import type { Car, CarCategory, PageSeoOverride, SiteSettings } from '../types/rental.ts';

export const LIVE_SITE_ORIGIN = 'https://24selfdrive.com';
export const SITE_BRAND_NAME = '24 Self Drive';
export const SITE_LOGO_PATH = '/24-self-drive-logo.png';
export const GOOGLE_BUSINESS_PROFILE_URL = 'https://share.google/IvJfXgE18S45CrMDL';
export const SELF_CANONICAL_PAGE_KEYS = ['home', 'bhopal'] as const;

export function normalizePrimaryDomainUrl(value: string): string {
  try {
    const url = new URL(value);
    if (
      [
        '24selfdrive.com',
        'www.24selfdrive.com',
        '24selfdrive.in',
        'www.24selfdrive.in',
      ].includes(url.hostname.toLowerCase())
    ) {
      url.protocol = 'https:';
      url.hostname = '24selfdrive.com';
      url.port = '';
    }
    return url.toString();
  } catch {
    return value;
  }
}

export interface SeoSection {
  heading: string;
  paragraphs: string[];
  items?: string[];
}

export interface SeoFaq {
  question: string;
  answer: string;
}

export interface SeoPageData {
  key: string;
  path: string;
  title: string;
  description: string;
  heading: string;
  intro: string;
  sections: SeoSection[];
  faqs?: SeoFaq[];
  category?: CarCategory;
  car?: SeoCarData;
}

export type SeoCarData = Pick<
  Car,
  | 'id'
  | 'slug'
  | 'name'
  | 'brand'
  | 'model'
  | 'modelYear'
  | 'variant'
  | 'category'
  | 'transmission'
  | 'fuelType'
  | 'seats'
  | 'dailyRateInr'
  | 'freeKmPerDay'
  | 'description'
  | 'seoTitle'
  | 'seoDescription'
  | 'imageAltText'
  | 'imageUrl'
  | 'highlights'
  | 'status'
> & { isArchived?: boolean };

export function getPageSeoOverride(
  settings: SiteSettings | null,
  pageKey: string,
): PageSeoOverride {
  return settings?.pageSeo?.[pageKey] ?? {};
}

const MIN_EMPTY_CATEGORY_WORDS = 100;

export function hasSufficientSeoContent(page: SeoPageData): boolean {
  const content = [
    page.intro,
    ...page.sections.flatMap((section) => [
      section.heading,
      ...section.paragraphs,
      ...(section.items ?? []),
    ]),
  ].join(' ');
  const wordCount = content.match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g)?.length ?? 0;
  return page.sections.length >= 2 && wordCount >= MIN_EMPTY_CATEGORY_WORDS;
}

export function getPageRobots(
  page: SeoPageData,
  override: PageSeoOverride,
  cars: SeoCarData[],
): string {
  if (SELF_CANONICAL_PAGE_KEYS.some((key) => key === page.key)) return 'index,follow';
  if (page.key === 'hatchback') {
    const hasInventory = cars.some(
      (car) => car.category === 'Hatchback' && !car.isArchived,
    );
    return hasInventory || hasSufficientSeoContent(page) ? 'index,follow' : 'noindex,follow';
  }
  return override.robots || 'index,follow';
}

export function getPageCanonicalUrl(
  page: SeoPageData,
  override: PageSeoOverride,
  origin: string,
): string {
  const canonicalOverride = override.canonicalUrl?.trim();
  const selfCanonical =
    SELF_CANONICAL_PAGE_KEYS.some((key) => key === page.key) || !canonicalOverride;
  return normalizePrimaryDomainUrl(
    selfCanonical
      ? new URL(page.path, origin).toString()
      : canonicalOverride || new URL(page.path, origin).toString(),
  );
}

function isSeoCarData(value: unknown): value is SeoCarData {
  if (!value || typeof value !== 'object') return false;
  const car = value as Record<string, unknown>;
  return (
    typeof car.id === 'string' &&
    typeof car.name === 'string' &&
    typeof car.brand === 'string' &&
    typeof car.model === 'string' &&
    typeof car.modelYear === 'number' &&
    typeof car.variant === 'string' &&
    typeof car.category === 'string' &&
    ['Hatchback', 'Sedan', 'SUV', 'Luxury'].includes(car.category) &&
    typeof car.transmission === 'string' &&
    ['Manual', 'Automatic'].includes(car.transmission) &&
    typeof car.fuelType === 'string' &&
    ['Petrol', 'Diesel', 'CNG', 'Electric', 'Petrol / CNG'].includes(car.fuelType) &&
    typeof car.seats === 'number' &&
    typeof car.dailyRateInr === 'number' &&
    typeof car.freeKmPerDay === 'number' &&
    typeof car.description === 'string' &&
    typeof car.imageUrl === 'string' &&
    Array.isArray(car.highlights) &&
    car.highlights.every((highlight) => typeof highlight === 'string') &&
    typeof car.status === 'string' &&
    ['Available', 'Booked', 'Unavailable', 'Under Maintenance'].includes(car.status)
  );
}

export function parseSeoCarsBootstrap(serialized: string | null): SeoCarData[] {
  if (!serialized) return [];
  try {
    const value: unknown = JSON.parse(serialized);
    if (!value || typeof value !== 'object' || !('cars' in value) || !Array.isArray(value.cars)) {
      console.error('Invalid SEO car bootstrap payload.');
      return [];
    }
    const cars = value.cars.filter(isSeoCarData);
    if (cars.length !== value.cars.length) {
      console.error('SEO car bootstrap payload contains invalid vehicle data.');
    }
    return cars;
  } catch (error) {
    console.error('Unable to parse SEO car bootstrap data.', error);
    return [];
  }
}

export const SEO_PAGES: SeoPageData[] = [
  {
    key: 'home',
    path: '/',
    title: 'Self Drive Car Rental in Bhopal | 24 Self Drive',
    description:
      'Looking for a self drive car rental in Bhopal? Compare hatchbacks, sedans and SUVs, check daily rates and pickup options, and request your dates with 24 Self Drive.',
    heading: 'Self Drive Car Rental in Bhopal',
    intro:
      'Find a self drive car in Bhopal for a city trip or a longer journey. Compare the cars currently listed by 24 Self Drive, review each vehicle’s rates and terms, then choose your dates and pickup point.',
    sections: [
      {
        heading: 'Compare self-drive cars in Bhopal',
        paragraphs: [
          'Browse hatchbacks for compact everyday trips, sedans when you need a different balance of cabin and luggage space, or SUVs with the seating capacity shown on each listing. Vehicle features, rates and date-specific availability vary, so check the individual car details before requesting a booking.',
        ],
        items: [
          'Compare current daily rates and included kilometres.',
          'Check vehicle transmission, seating and listed features.',
          'Select dates and a Bhopal pickup option to check availability.',
        ],
      },
      {
        heading: 'Choose a Bhopal pickup point',
        paragraphs: [
          'Pickup options listed by 24 Self Drive include MP Nagar, Raja Bhoj Airport, Rani Kamlapati Station, Arera Colony and Kolar Road. Choose the most convenient listed point and confirm its handover time and any delivery charge in your booking details.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Where can I find a self-drive car rental near me in Bhopal?',
        answer:
          '24 Self Drive lists pickup options at MP Nagar, Raja Bhoj Airport, Rani Kamlapati Station, Arera Colony and Kolar Road. Select a pickup point when checking your dates and confirm handover details before booking.',
      },
      {
        question: 'How do I book a self-drive car in Bhopal?',
        answer:
          'Choose a car, enter your pickup and return dates, select a listed pickup point, then review the vehicle details and booking summary before sending your request.',
      },
      {
        question: 'Can I request a monthly self-drive car rental in Bhopal?',
        answer:
          'For a longer rental, contact 24 Self Drive to confirm which cars have a monthly rate, the dates available and the applicable terms. Monthly pricing and availability depend on the selected vehicle.',
      },
    ],
  },
  {
    key: 'bhopal',
    path: '/self-drive-car-rental-bhopal',
    title: 'Self Drive Car Hire in Bhopal | 24 Self Drive',
    description:
      'Arrange self drive car hire in Bhopal with 24 Self Drive. Review rental terms, pickup options and current vehicle rates, and ask about longer bookings.',
    heading: 'Self Drive Car Hire in Bhopal',
    intro:
      'Need car hire without a driver in Bhopal? Compare the 24 Self Drive fleet and the terms shown for each car, then request the vehicle and dates that suit your journey. For longer stays, contact the team to confirm monthly self-drive car rental options, rates and availability.',
    sections: [
      {
        heading: 'Plan a self-drive car hire in Bhopal',
        paragraphs: [
          'Choose from the pickup points currently listed for MP Nagar, Raja Bhoj Airport, Rani Kamlapati Station, Arera Colony and Kolar Road. Handover times and delivery fees vary by pickup point; confirm the details for your booking before you travel.',
        ],
      },
      {
        heading: 'Check rental terms before you book',
        paragraphs: [
          'Compare the category, seating, transmission, fuel type, daily rate and included kilometres on each vehicle listing. Booking availability is date-specific. Review the booking summary for applicable charges, deposit and return details before submitting your request.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What should I check before hiring a self-drive car?',
        answer:
          'Compare the vehicle specifications, included kilometres and rate, and review the deposit and other charges in the booking summary. Confirm your pickup point and return details for the selected dates.',
      },
      {
        question: 'Can I arrange a monthly car hire in Bhopal?',
        answer:
          'Contact 24 Self Drive with your preferred car and rental dates to ask about monthly rates and availability. The applicable price and terms depend on the vehicle and dates.',
      },
    ],
  },
  {
    key: 'cars',
    path: '/cars',
    title: 'Self-Drive Cars for Rent in Bhopal | 24 Self Drive',
    description:
      'Compare the current 24 Self Drive fleet in Bhopal, including hatchbacks, sedans and SUVs. Review rates and vehicle details before requesting a booking.',
    heading: 'All Self Drive Cars',
    intro:
      'Browse the vehicles currently listed for self-drive rental in Bhopal. Rates and specifications are shown for each car; date-specific availability is confirmed during the booking flow.',
    sections: [
      {
        heading: 'Browse by category',
        paragraphs: ['Choose a vehicle category to narrow the fleet to your seating and trip requirements.'],
      },
    ],
  },
  {
    key: 'hatchback',
    path: '/cars/hatchback',
    title: 'Hatchback on Rent in Bhopal | Self Drive Cars | 24 Self Drive',
    description:
      'Looking for a hatchback on rent in Bhopal? Compare listed self-drive hatchbacks, features and daily rates from 24 Self Drive, then check your dates.',
    heading: 'Hatchback Cars for Rent in Bhopal',
    intro:
      'Compare hatchbacks for rent in Bhopal from 24 Self Drive. A compact car can be a practical choice for city errands and smaller groups; check each listing for its actual seating, luggage space, transmission and features.',
    category: 'Hatchback',
    sections: [
      {
        heading: 'Find a hatchback for your Bhopal trip',
        paragraphs: [
          'The hatchbacks listed here have different specifications and rates. Compare the daily price, transmission, fuel type, seating and included kilometres shown on each vehicle card. A listing’s availability can change with your dates, so check the booking flow before making plans.',
        ],
      },
      {
        heading: 'Check the details before booking',
        paragraphs: [
          'Consider how many people and bags you will carry, then open a vehicle listing for its equipment and rental terms. Choose your pickup point and dates to check availability; the booking summary shows the charges that apply to your request.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How much does it cost to rent a hatchback in Bhopal?',
        answer:
          'Daily rates depend on the car and your dates. Compare the current rate on each hatchback listing and review the booking summary for applicable charges before sending a request.',
      },
      {
        question: 'How do I choose a hatchback for a self-drive trip?',
        answer:
          'Check the listed seating, luggage space, transmission, included kilometres and features, then compare the cars against your passengers, bags and route.',
      },
    ],
  },
  {
    key: 'sedan',
    path: '/cars/sedan',
    title: 'Sedan on Rent in Bhopal | Self Drive Cars | 24 Self Drive',
    description:
      'Find a sedan on rent in Bhopal for a self-drive trip. Compare listed models, seating, features and daily rates from 24 Self Drive.',
    heading: 'Sedan Cars for Rent in Bhopal',
    intro:
      'Browse sedans for rent in Bhopal from 24 Self Drive. Compare the cars currently listed for your journey and use the vehicle details—not the category name alone—to decide which one fits.',
    category: 'Sedan',
    sections: [
      {
        heading: 'Compare sedan rental options',
        paragraphs: [
          'Review seating, luggage capacity, transmission, fuel type and the daily rate shown for each sedan. Vehicle features and prices vary by model. Enter your actual pickup and return dates to check availability before you choose a car.',
        ],
      },
      {
        heading: 'Book a sedan for your dates',
        paragraphs: [
          'Select a listed sedan to see its individual features and rental details. Confirm the pickup point, included kilometres and the charges in the booking summary; availability is confirmed for the dates you request.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What should I compare when renting a sedan?',
        answer:
          'Compare the listed seating, luggage capacity, transmission, fuel type, daily rate and included kilometres. Check the specific model and booking terms for your dates.',
      },
      {
        question: 'Can I pick up a rental sedan at the airport?',
        answer:
          'Raja Bhoj Airport is one of the pickup options listed by 24 Self Drive. Select it when checking your dates and confirm the handover timing and any delivery fee in your booking details.',
      },
    ],
  },
  {
    key: 'suv',
    path: '/cars/suv',
    title: 'SUV on Rent in Bhopal | Self Drive Cars | 24 Self Drive',
    description:
      'Looking for an SUV on rent in Bhopal? Compare self-drive SUVs, seating, features and current daily rates from 24 Self Drive.',
    heading: 'SUVs for Rent in Bhopal',
    intro:
      'Explore SUVs for rent in Bhopal from 24 Self Drive. Compare the vehicles currently listed and check the seating, luggage capacity, features and rate for each model before requesting your dates.',
    category: 'SUV',
    sections: [
      {
        heading: 'Compare self-drive SUVs in Bhopal',
        paragraphs: [
          'SUV seating and luggage space vary by model. Check the capacity, transmission, fuel type, listed features and daily rate on each vehicle card, then compare those details with your group and route.',
        ],
      },
      {
        heading: 'Check SUV availability and rental terms',
        paragraphs: [
          'Enter your pickup and return dates to check whether a listed SUV is available. Before submitting a booking request, confirm the selected pickup point, included kilometres and applicable charges shown in the booking summary.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Are 5-seater and 7-seater SUVs available for rent in Bhopal?',
        answer:
          'Seating capacity varies by the SUVs currently listed. Check the seats shown on each vehicle card and confirm date-specific availability before booking.',
      },
      {
        question: 'What should I check before booking a self-drive SUV?',
        answer:
          'Compare seats, luggage capacity, transmission, fuel type, included kilometres and the daily rate. Review the vehicle-specific charges and rental terms in your booking summary.',
      },
    ],
  },
  {
    key: 'about',
    path: '/about',
    title: 'About 24 Self Drive | Bhopal Car Rental',
    description:
      'Learn about 24 Self Drive, a Bhopal-based self-drive car rental service with listed pickup options and a fleet of hatchbacks, sedans and SUVs.',
    heading: 'About 24 Self Drive',
    intro:
      '24 Self Drive is a self-drive car rental service serving customers in Bhopal, Madhya Pradesh. The website lists the fleet, vehicle terms and pickup options so customers can compare before requesting a booking.',
    sections: [
      {
        heading: 'How the service works',
        paragraphs: [
          'Choose a car, enter your travel dates, select a listed Bhopal pickup hub and submit the booking details. Check the vehicle-specific terms and charges shown before confirming.',
        ],
      },
      {
        heading: 'Local pickup information',
        paragraphs: [
          'Current pickup options are listed on the website. They are handover points, not separate branch locations. Contact 24 Self Drive to confirm the pickup arrangements for a reservation.',
        ],
      },
    ],
  },
  {
    key: 'contact',
    path: '/contact',
    title: 'Contact 24 Self Drive | Bhopal',
    description:
      'Contact 24 Self Drive about self-drive car rental in Bhopal, vehicle availability, pickup hubs or an existing booking.',
    heading: 'Contact 24 Self Drive',
    intro:
      'For a Bhopal car rental enquiry, contact 24 Self Drive using the phone, email or WhatsApp details shown on this page. Include your travel dates and preferred vehicle category.',
    sections: [
      {
        heading: 'Booking enquiries',
        paragraphs: [
          'Share your dates, preferred car category and pickup option. For an existing reservation, include your booking reference but do not send payment details or identity documents in a public message.',
        ],
      },
    ],
  },
  {
    key: 'policies',
    path: '/rental-policies',
    title: 'Self Drive Rental Policies | 24 Self Drive Bhopal',
    description:
      'Read key booking, pickup, driving licence, distance, deposit and cancellation information for self-drive car rentals with 24 Self Drive in Bhopal.',
    heading: 'Rental Policies',
    intro:
      'Review the information below before requesting a self-drive car rental. The final vehicle-specific charges and terms displayed during booking take precedence; contact 24 Self Drive if anything is unclear.',
    sections: [
      {
        heading: 'Driver and documents',
        paragraphs: [
          'The booking flow requests the renter’s name, Indian mobile number, email and driving licence details. Bring the required valid documents for identity and licence verification at handover.',
        ],
      },
      {
        heading: 'Distance, charges and deposit',
        paragraphs: [
          'The listing shows the included kilometres, daily rental rate, refundable security deposit and extra-use charges for each car. Check the current vehicle listing and booking summary because amounts can vary by vehicle.',
        ],
      },
      {
        heading: 'Pickup, return and changes',
        paragraphs: [
          'Confirm the pickup hub, handover timing, return timing and any delivery fee before completing a booking. Contact the business directly to ask about changes, late returns or cancellations; this website does not publish a universal refund promise.',
        ],
      },
    ],
  },
  {
    key: 'blog',
    path: '/blog',
    title: 'Bhopal Self Drive Travel Guide | 24 Self Drive Blog',
    description:
      'Practical guidance for planning a self-drive trip from Bhopal, choosing a car category and checking rental terms before setting out.',
    heading: 'Bhopal Self Drive Travel Guide',
    intro:
      'Plan a self-drive journey from Bhopal by matching the vehicle to your passengers, luggage and route. Always check current road conditions and the car’s rental terms before departure.',
    sections: [
      {
        heading: 'Choose a vehicle for the route',
        paragraphs: [
          'A hatchback may work for a small group and light luggage; a sedan provides a different balance of cabin and boot space; an SUV can offer more seating in selected models. Compare the actual specifications rather than choosing by category alone.',
        ],
      },
      {
        heading: 'Prepare before leaving Bhopal',
        paragraphs: [
          'Confirm the pickup point, included kilometres, fuel arrangement, deposit and return timing. Plan breaks for longer drives and check current route conditions for destinations such as Sanchi, Ujjain or Indore.',
        ],
      },
    ],
  },
];

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
}

export function getCarSlug(car: Pick<Car, 'id' | 'name' | 'slug'>): string {
  return car.slug || `${slugify(car.name) || 'car'}-${car.id}`;
}

export function getSeoPage(pathname: string, cars: SeoCarData[] = []): SeoPageData | null {
  const normalizedPath = pathname.replace(/\/+$/, '') || '/';
  const staticPage = SEO_PAGES.find((page) => page.path === normalizedPath);
  if (staticPage) return staticPage;

  const car = cars.find((item) => getCarSlug(item) === normalizedPath.slice('/cars/'.length));
  if (!car || !normalizedPath.startsWith('/cars/')) return null;

  const title =
    car.seoTitle?.trim() || `${car.name} Self Drive Rental in Bhopal | 24 Self Drive`;
  const description =
    car.seoDescription?.trim() ||
    `${car.name} ${car.modelYear} ${car.category.toLowerCase()} available for self-drive rental in Bhopal. Check specifications, daily rate and date-specific availability with 24 Self Drive.`;
  return {
    key: `car:${getCarSlug(car)}`,
    path: `/cars/${getCarSlug(car)}`,
    title,
    description,
    heading: `${car.name} Self Drive Rental in Bhopal`,
    intro: car.description || `${car.name} is listed for self-drive rental in Bhopal.`,
    sections: [
      {
        heading: 'Vehicle details',
        paragraphs: [
          `${car.modelYear} ${car.category.toLowerCase()} · ${car.transmission} · ${car.fuelType} · ${car.seats} seats. Listed at ₹${car.dailyRateInr.toLocaleString('en-IN')} per day, with ${car.freeKmPerDay} included kilometres per day.`,
        ],
        items: car.highlights,
      },
    ],
    car,
  };
}
