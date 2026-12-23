import { useCallback, useEffect, useRef, useState } from 'react';
import { CarBookingModal } from './components/CarBookingModal.tsx';
import { FleetSection } from './components/FleetSection.tsx';
import { Footer } from './components/Footer.tsx';
import {
  GoogleBusinessProfileSection,
  GoogleReviewsSection,
} from './components/GoogleBusinessProfileSection.tsx';
import { HeroSection } from './components/HeroSection.tsx';
import { InquiryAndLookupSection } from './components/InquiryAndLookupSection.tsx';
import { Navbar } from './components/Navbar.tsx';
import { ProcessAndHubsSection } from './components/ProcessAndHubsSection.tsx';
import { WhatsAppFloatButton } from './components/WhatsAppFloatButton.tsx';
import { AdminApp } from './components/admin/AdminApp.tsx';
import { SeoPage } from './components/SeoPage.tsx';
import { PICKUP_HUBS } from './data/fleet.ts';
import {
  getPageSeoOverride,
  getPageCanonicalUrl,
  getPageRobots,
  getSeoPage,
  LIVE_SITE_ORIGIN,
  normalizePrimaryDomainUrl,
  SITE_BRAND_NAME,
  SITE_LOGO_PATH,
} from './data/seo.ts';
import type { SeoCarData } from './data/seo.ts';
import type {
  CarCategory,
  CarWithAvailability,
  SiteSettings,
  TransmissionType,
} from './types/rental.ts';
import { getDefaultDates } from './utils/whatsapp.ts';

interface AppProps {
  initialSeoCars: SeoCarData[];
}

export default function App({ initialSeoCars }: AppProps) {
  const [pathname, setPathname] = useState(() => window.location.pathname);
  const previousPathname = useRef(pathname);

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((nextPath: string) => {
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
      setPathname(nextPath);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const defaults = getDefaultDates();
  const [pickupHubId, setPickupHubId] = useState(PICKUP_HUBS[0].id);
  const [pickupDate, setPickupDate] = useState(defaults.pickupDate);
  const [returnDate, setReturnDate] = useState(defaults.returnDate);
  const [category, setCategory] = useState<CarCategory | 'All'>('All');
  const [transmission, setTransmission] = useState<TransmissionType | 'All'>('All');

  const [cars, setCars] = useState<CarWithAvailability[]>([]);
  const [seoCars, setSeoCars] = useState<SeoCarData[]>(initialSeoCars);
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCar, setSelectedCar] = useState<CarWithAvailability | null>(null);

  const isAdminRoute = pathname.startsWith('/admin');
  const seoPage = getSeoPage(pathname, seoCars);

  useEffect(() => {
    if (isAdminRoute || !seoPage || !settings) return;
    const overrides = getPageSeoOverride(settings, seoPage.key);
    const title = overrides.title?.trim() || seoPage.title;
    const description = overrides.description?.trim() || seoPage.description;
    const canonical = getPageCanonicalUrl(seoPage, overrides, LIVE_SITE_ORIGIN);
    const robots = getPageRobots(seoPage, overrides, seoCars);
    document.title = title;

    function setMeta(name: string, content: string, property = false) {
      const selector = property ? `meta[property="${name}"]` : `meta[name="${name}"]`;
      let tag = document.head.querySelector<HTMLMetaElement>(selector);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(property ? 'property' : 'name', name);
        document.head.appendChild(tag);
      }
      tag.content = content;
    }

    setMeta('description', description);
    setMeta('robots', robots);
    setMeta('og:title', title, true);
    setMeta('og:description', description, true);
    setMeta('og:url', canonical, true);
    setMeta('og:site_name', SITE_BRAND_NAME, true);
    setMeta('twitter:card', 'summary_large_image');
    setMeta('twitter:title', title);
    setMeta('twitter:description', description);
    const ogImage = overrides.ogImage || seoPage.car?.imageUrl || SITE_LOGO_PATH;
    const absoluteOgImage = normalizePrimaryDomainUrl(new URL(ogImage, LIVE_SITE_ORIGIN).toString());
    setMeta('og:image', absoluteOgImage, true);
    const imageAlt =
      ogImage === SITE_LOGO_PATH
        ? `${SITE_BRAND_NAME} official logo`
        : `${SITE_BRAND_NAME} self-drive car rental in Bhopal`;
    setMeta('og:image:alt', imageAlt, true);
    setMeta('twitter:image', absoluteOgImage);
    setMeta('twitter:image:alt', imageAlt);

    let canonicalTag = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalTag) {
      canonicalTag = document.createElement('link');
      canonicalTag.rel = 'canonical';
      document.head.appendChild(canonicalTag);
    }
    canonicalTag.href = canonical;
  }, [isAdminRoute, seoCars, seoPage, settings]);

  useEffect(() => {
    if (previousPathname.current === pathname) return;
    const previous = previousPathname.current;
    previousPathname.current = pathname;
    if (pathname.startsWith('/admin')) return;

    const trackingWindow = window as Window & {
      dataLayer?: Array<Record<string, unknown>>;
    };
    const dataLayer =
      trackingWindow.dataLayer ?? (trackingWindow.dataLayer = []);
    const pagePath = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    dataLayer.push({
      event: 'page_view',
      page_location: window.location.href,
      page_path: pagePath,
      page_referrer: new URL(previous, window.location.origin).href,
      page_title: document.title,
    });
  }, [pathname]);

  const fetchFleet = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams({
        category,
        transmission,
        pickupDate,
        returnDate,
      });
      const res = await fetch(`/api/fleet?${params.toString()}`);
      if (!res.ok) {
        throw new Error('Server returned an error loading fleet availability.');
      }
      const data = (await res.json()) as {
        cars: CarWithAvailability[];
        settings?: SiteSettings;
      };
      setCars(data.cars);
      setSeoCars(data.cars);
      if (data.settings) {
        setSettings(data.settings);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to reach fleet server.');
    } finally {
      setLoading(false);
    }
  }, [category, transmission, pickupDate, returnDate]);

  useEffect(() => {
    if (!isAdminRoute) {
      void fetchFleet();
    }
  }, [isAdminRoute, fetchFleet]);

  if (isAdminRoute) {
    return <AdminApp onNavigatePublic={() => navigate('/')} />;
  }
  if (seoPage && pathname !== '/') {
    return (
      <SeoPage
        page={seoPage}
        cars={seoCars}
        settings={settings}
        fleetLoading={loading}
        fleetError={error}
      />
    );
  }
  if (/^\/cars\/[^/]+\/?$/.test(pathname)) {
    const slug = pathname.replace(/\/+$/, '').slice('/cars/'.length);
    return (
      <main className="mx-auto max-w-3xl px-4 py-16 text-neutral-950">
        <h1 className="font-display text-3xl font-bold">Car details</h1>
        <p className="mt-4 leading-7 text-neutral-700">
          {loading
            ? `Loading vehicle details for ${slug}…`
            : error
              ? `Unable to load vehicle details for ${slug}. ${error}`
              : `No current vehicle listing was found for ${slug}.`}
        </p>
      </main>
    );
  }

  function handleHeroSearch(params: {
    hubId: string;
    pickupDate: string;
    returnDate: string;
    category: CarCategory | 'All';
  }) {
    setPickupHubId(params.hubId);
    setPickupDate(params.pickupDate);
    setReturnDate(params.returnDate);
    setCategory(params.category);

    const el = document.getElementById('fleet');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function handleNavbarBookClick() {
    const firstAvailable = cars.find((c) => c.available) ?? cars[0] ?? null;
    if (firstAvailable) {
      setSelectedCar(firstAvailable);
    } else {
      document.getElementById('fleet')?.scrollIntoView({ behavior: 'smooth' });
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-neutral-950">
      <Navbar settings={settings} onBookClick={handleNavbarBookClick} />

      <main className="flex-1">
        <HeroSection
          pickupDate={pickupDate}
          returnDate={returnDate}
          selectedHubId={pickupHubId}
          selectedCategory={category}
          onSearchAvailability={handleHeroSearch}
        />

        <FleetSection
          cars={cars}
          loading={loading}
          error={error}
          category={category}
          transmission={transmission}
          pickupDate={pickupDate}
          returnDate={returnDate}
          whatsappNumber={settings?.whatsappNumber}
          onCategoryChange={setCategory}
          onTransmissionChange={setTransmission}
          onRetry={fetchFleet}
          onSelectCar={setSelectedCar}
        />

        <ProcessAndHubsSection />

        <GoogleBusinessProfileSection />

        <GoogleReviewsSection />

        <InquiryAndLookupSection />
      </main>

      <Footer settings={settings} onNavigateAdmin={() => navigate('/admin')} />

      <WhatsAppFloatButton whatsappNumber={settings?.whatsappNumber} />

      <CarBookingModal
        car={selectedCar}
        initialHubId={pickupHubId}
        initialPickupDate={pickupDate}
        initialReturnDate={returnDate}
        onClose={() => setSelectedCar(null)}
        onBookingConfirmed={() => {
          void fetchFleet();
        }}
      />
    </div>
  );
}
