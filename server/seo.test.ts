import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { DEFAULT_SITE_SETTINGS, FLEET_CARS } from '../src/data/fleet.ts';
import {
  getPageCanonicalUrl,
  getPageRobots,
  getSeoPage,
  LIVE_SITE_ORIGIN,
  parseSeoCarsBootstrap,
  SEO_PAGES,
  type SeoCarData,
} from '../src/data/seo.ts';
import type { Car } from '../src/types/rental.ts';
import { buildRobotsTxt, buildSitemapXml, renderSeoDocument } from './seo.ts';

const sedan: Car = {
  ...FLEET_CARS[0],
  id: 'seo-test-sedan',
  slug: 'seo-test-sedan',
  name: 'SEO Test Sedan',
  category: 'Sedan',
  status: 'Available',
  isArchived: false,
};

const hatchback: Car = {
  ...sedan,
  id: 'seo-test-hatchback',
  slug: 'seo-test-hatchback',
  name: 'SEO Test Hatchback',
  category: 'Hatchback',
};

describe('SEO canonical and indexability rules', () => {
  it('keeps the homepage and Bhopal landing page self-canonical and indexable', () => {
    const home = SEO_PAGES.find((page) => page.key === 'home')!;
    const bhopal = SEO_PAGES.find((page) => page.key === 'bhopal')!;
    const incorrectHomeOverride = {
      canonicalUrl: 'https://24selfdrive.com/self-drive-car-rental-bhopal',
      robots: 'noindex,nofollow' as const,
    };

    assert.equal(getPageCanonicalUrl(home, incorrectHomeOverride, LIVE_SITE_ORIGIN), `${LIVE_SITE_ORIGIN}/`);
    assert.equal(
      getPageCanonicalUrl(bhopal, { canonicalUrl: `${LIVE_SITE_ORIGIN}/` }, LIVE_SITE_ORIGIN),
      `${LIVE_SITE_ORIGIN}/self-drive-car-rental-bhopal`,
    );
    assert.equal(getPageRobots(home, incorrectHomeOverride, []), 'index,follow');
    assert.equal(getPageRobots(bhopal, incorrectHomeOverride, []), 'index,follow');
  });

  it('changes hatchback indexability with inventory or sufficient original content', () => {
    const page = getSeoPage('/cars/hatchback')!;
    const archivedHatchback: SeoCarData = { ...hatchback, isArchived: true };

    assert.equal(getPageRobots(page, {}, []), 'noindex,follow');
    assert.equal(getPageRobots(page, {}, [archivedHatchback]), 'noindex,follow');
    assert.equal(getPageRobots(page, {}, [hatchback]), 'index,follow');
    assert.equal(
      getPageRobots(
        {
          ...page,
          intro: Array.from({ length: 110 }, () => 'useful').join(' '),
          sections: [
            { heading: 'First section', paragraphs: ['Detailed original guidance.'] },
            { heading: 'Second section', paragraphs: ['More specific information.'] },
          ],
        },
        {},
        [],
      ),
      'index,follow',
    );
  });
});

describe('SEO rendering and sitemap', () => {
  it('renders vehicle-specific SEO content and bootstraps only public vehicle fields', () => {
    const template =
      '<!doctype html><html><head><title>Default</title><link rel="canonical" href="/" /></head><body><div id="root"></div></body></html>';
    const rendered = renderSeoDocument(
      template,
      `/cars/${sedan.slug}`,
      [sedan],
      DEFAULT_SITE_SETTINGS,
      LIVE_SITE_ORIGIN,
    );

    assert.ok(rendered);
    assert.equal(rendered.page.car?.name, sedan.name);
    assert.equal(rendered.canonical, `${LIVE_SITE_ORIGIN}/cars/${sedan.slug}`);
    assert.ok(rendered.html.includes(`<title>${sedan.name} Self Drive Rental in Bhopal | 24 Self Drive</title>`));
    assert.match(rendered.html, new RegExp(`<h1[^>]*>${sedan.name} Self Drive Rental in Bhopal</h1>`));
    assert.ok(rendered.html.includes(sedan.description));
    assert.ok(rendered.html.includes(`₹${sedan.dailyRateInr.toLocaleString('en-IN')} per day`));
    assert.ok(rendered.html.includes(`<link rel="canonical" href="${LIVE_SITE_ORIGIN}/cars/${sedan.slug}" />`));
    assert.doesNotMatch(rendered.html, /Book a Self-Drive Car in Bhopal/);
    assert.match(rendered.html, /id="seo-bootstrap"/);
    assert.doesNotMatch(rendered.html, /blockedDates|registrationCode|securityDepositInr/);

    const structuredData = rendered.html.match(
      /<script type="application\/ld\+json">([\s\S]*?)<\/script>/,
    );
    assert.ok(structuredData);
    const graph = (JSON.parse(structuredData[1]) as {
      '@graph': Array<Record<string, unknown>>;
    })['@graph'];
    assert.deepEqual(
      graph.map((entity) => entity['@type']),
      ['Organization', 'WebSite', 'AutoRental', 'BreadcrumbList', 'Vehicle'],
    );
    for (const entity of graph.filter(
      (item) => item['@type'] === 'Organization' || item['@type'] === 'AutoRental',
    )) {
      const city = entity.areaServed as Record<string, unknown>;
      const region = city.containedInPlace as Record<string, unknown>;
      const country = region.containedInPlace as Record<string, unknown>;
      assert.equal(city['@type'], 'City');
      assert.equal(region['@type'], 'AdministrativeArea');
      assert.equal(country['@type'], 'Country');
      assert.equal(country.name, 'India');
    }

    const bootstrap = rendered.html.match(/<script id="seo-bootstrap" type="application\/json">([\s\S]*?)<\/script>/);
    assert.ok(bootstrap);
    assert.equal(parseSeoCarsBootstrap(bootstrap[1])[0]?.name, sedan.name);
  });

  it('lists unique self-canonical HTTPS pages and excludes empty hatchback categories', () => {
    const settings = {
      ...DEFAULT_SITE_SETTINGS,
      pageSeo: {
        home: { canonicalUrl: `${LIVE_SITE_ORIGIN}/self-drive-car-rental-bhopal` },
        bhopal: { canonicalUrl: `${LIVE_SITE_ORIGIN}/` },
      },
    };
    const xml = buildSitemapXml([sedan], settings, LIVE_SITE_ORIGIN);
    const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
    const parsedUrls = urls.map((url) => new URL(url));

    assert.equal(new Set(urls).size, urls.length);
    assert.ok(urls.includes(`${LIVE_SITE_ORIGIN}/`));
    assert.ok(urls.includes(`${LIVE_SITE_ORIGIN}/self-drive-car-rental-bhopal`));
    assert.ok(urls.includes(`${LIVE_SITE_ORIGIN}/cars/${sedan.slug}`));
    assert.ok(!urls.includes(`${LIVE_SITE_ORIGIN}/cars/hatchback`));
    for (const url of parsedUrls) {
      assert.equal(url.protocol, 'https:');
      assert.equal(url.hostname, '24selfdrive.com');
      assert.equal(url.search, '');
      assert.equal(url.hash, '');
    }
  });

  it('allows public images while keeping API paths disallowed in robots.txt', () => {
    const robots = buildRobotsTxt(LIVE_SITE_ORIGIN);

    assert.match(robots, /Allow: \/api\/images\//);
    assert.match(robots, /Disallow: \/api\//);
    assert.doesNotMatch(robots, /^Disallow:\s*\/admin\b/m);
    assert.match(robots, /Sitemap: https:\/\/24selfdrive\.com\/sitemap\.xml/);
  });
});
