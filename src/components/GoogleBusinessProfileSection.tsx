import { ExternalLink, MapPin, MessageSquareText } from 'lucide-react';
import { GOOGLE_BUSINESS_PROFILE_URL } from '../data/seo.ts';

export { GOOGLE_BUSINESS_PROFILE_URL };

export const GOOGLE_MAPS_EMBED_URL =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3669.1375753706593!2d77.39347727531701!3d23.128646079099656!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x397c45006366819d%3A0x2570482950e1c112!2s24%20self%20drive!5e0!3m2!1sen!2sin!4v1798002923460!5m2!1sen!2sin';

export function GoogleBusinessProfileSection() {
  return (
    <section
      aria-labelledby="google-business-profile-heading"
      className="bg-neutral-50 py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <p className="mb-2 text-xs font-medium uppercase tracking-wider text-orange-600">
              Google Business Profile
            </p>
            <h2
              id="google-business-profile-heading"
              className="font-display text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl"
            >
              Find 24 Self Drive on Google
            </h2>
            <p className="mt-3 text-sm leading-6 text-neutral-600 sm:text-base">
              View our Google Business Profile for the latest business information and directions.
            </p>
          </div>
          <a
            href={GOOGLE_BUSINESS_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-orange-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-orange-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2"
          >
            <MapPin className="h-4 w-4" aria-hidden="true" />
            View on Google Maps
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

export function GoogleReviewsSection() {
  return (
    <section
      aria-labelledby="google-reviews-heading"
      className="border-y border-neutral-200 bg-white py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 rounded-2xl bg-[#0A0A0B] p-6 text-white sm:p-8 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <p className="mb-2 text-xs font-medium uppercase tracking-wider text-orange-400">
              Customer reviews
            </p>
            <h2
              id="google-reviews-heading"
              className="font-display text-2xl font-bold tracking-tight sm:text-3xl"
            >
              Read reviews on Google
            </h2>
            <p className="mt-3 text-sm leading-6 text-neutral-300 sm:text-base">
              See customer feedback directly on our Google Business Profile. Reviews and ratings
              are not reproduced here.
            </p>
          </div>
          <a
            href={GOOGLE_BUSINESS_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-lg border border-orange-400 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-orange-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0B]"
          >
            <MessageSquareText className="h-4 w-4" aria-hidden="true" />
            Read Google reviews
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
