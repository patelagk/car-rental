# 24 Self Drive SEO audit and keyword map

Audit date: 23 December 2026. Public HTML, robots.txt and sitemap.xml were fetched from `https://24selfdrive.com`. All ten static SEO routes and all seven vehicle routes in the live sitemap returned HTTP 200. The site uses server-rendered SEO pages and allows page title/description overrides in its admin settings; live values can therefore differ from source defaults.

## Existing-page audit

The live title, meta description, robots directive and H1 observed for every static SEO route were:

| Existing page | Live title | Live meta description | Robots | Live H1 / issue |
| --- | --- | --- | --- | --- |
| `/` | Self Drive Car Rental in Bhopal \| 24 Self Drive | Book a self-drive car in Bhopal with 24 Self Drive. Explore available cars, compare rental options and book your ride online with ease. | `index,follow` | “Book a Self-Drive Car in Bhopal”; title already targeted the main phrase, but H1 and description were less specific about categories and pickup options. |
| `/self-drive-car-rental-bhopal` | Car Rental Without Driver in Bhopal \| 24 Self Drive | Looking for a car rental without a driver in Bhopal? Compare the current fleet, daily rates, included kilometres and listed pickup hubs before requesting your dates. | `index,follow` | “Car Rental Without a Driver in Bhopal”; its title/H1 competed with the homepage’s Bhopal self-drive intent. |
| `/cars` | Self-Drive Cars for Rent in Bhopal \| 24 Self Drive | Compare the current 24 Self Drive fleet in Bhopal, including hatchbacks, sedans and SUVs. Review rates and vehicle details before requesting a booking. | `index,follow` | “All Self Drive Cars”; broad catalog had little supporting copy. |
| `/cars/hatchback` | Hatchback Car Rental in Bhopal \| 24 Self Drive | Compare hatchback cars for self-drive rental in Bhopal. See listed specifications and rates from 24 Self Drive before checking availability. | `noindex,follow` | “Hatchback Cars for Rent in Bhopal”; excluded from live sitemap due to `noindex` and had little original category copy. |
| `/cars/sedan` | Sedan Car Rental in Bhopal \| 24 Self Drive | Browse sedan cars for self-drive rental in Bhopal. Compare available models, seating, features and listed daily rates from 24 Self Drive. | `index,follow` | “Sedan Cars for Rent in Bhopal”; limited category-specific copy and no page-level FAQ. |
| `/cars/suv` | SUV Rental in Bhopal \| 24 Self Drive | Compare SUVs available for self-drive rental in Bhopal. Review seating, fuel, transmission and current rates with 24 Self Drive. | `index,follow` | “SUV Rental in Bhopal”; limited category-specific copy and no page-level FAQ. |
| `/about` | About 24 Self Drive \| Bhopal Car Rental | Learn about 24 Self Drive, a Bhopal-based self-drive car rental service with listed pickup options and a fleet of hatchbacks, sedans and SUVs. | `index,follow` | “About 24 Self Drive”; informational page, no targeted service keyword required. |
| `/contact` | Contact 24 Self Drive \| Bhopal | Contact 24 Self Drive about self-drive car rental in Bhopal, vehicle availability, pickup hubs or an existing booking. | `index,follow` | “Contact 24 Self Drive”; contact page, no targeted service keyword required. |
| `/rental-policies` | Self Drive Rental Policies \| 24 Self Drive Bhopal | Read key booking, pickup, driving licence, distance, deposit and cancellation information for self-drive car rentals with 24 Self Drive in Bhopal. | `index,follow` | “Rental Policies”; policy page, no targeted service keyword required. |
| `/blog` | Bhopal Self Drive Travel Guide \| 24 Self Drive Blog | Practical guidance for planning a self-drive trip from Bhopal, choosing a car category and checking rental terms before setting out. | `index,follow` | “Bhopal Self Drive Travel Guide”; informational page, no targeted service keyword required. |

The seven live vehicle-detail URLs in the sitemap use generated titles and descriptions. Their observed metadata followed the pattern `<inventory name> Self Drive Rental in Bhopal | 24 Self Drive`; names were sometimes lower-case in the live inventory.

| Vehicle page | Live title | Live meta description | Mapped intent |
| --- | --- | --- | --- |
| `/cars/dzire-dzire-740` | dzire Self Drive Rental in Bhopal \| 24 Self Drive | dzire 2025 sedan available for self-drive rental in Bhopal. Check specifications, daily rate and date-specific availability with 24 Self Drive. | Dzire self-drive rental in Bhopal; sedan |
| `/cars/nissan-gravite-nissan-gravite-163` | nissan  gravite Self Drive Rental in Bhopal \| 24 Self Drive | nissan  gravite 2025 suv available for self-drive rental in Bhopal. Check specifications, daily rate and date-specific availability with 24 Self Drive. | Nissan Gravite self-drive rental in Bhopal; SUV |
| `/cars/creta-creta-397` | creta Self Drive Rental in Bhopal \| 24 Self Drive | creta 2025 suv available for self-drive rental in Bhopal. Check specifications, daily rate and date-specific availability with 24 Self Drive. | Creta self-drive rental in Bhopal; SUV |
| `/cars/ertiga-ertiga-778` | ertiga Self Drive Rental in Bhopal \| 24 Self Drive | ertiga 2025 suv available for self-drive rental in Bhopal. Check specifications, daily rate and date-specific availability with 24 Self Drive. | Ertiga self-drive rental in Bhopal; SUV |
| `/cars/thar-thar-139` | thar Self Drive Rental in Bhopal \| 24 Self Drive | thar 2025 suv available for self-drive rental in Bhopal. Check specifications, daily rate and date-specific availability with 24 Self Drive. | Thar self-drive rental in Bhopal; SUV |
| `/cars/verna-verna-457` | verna Self Drive Rental in Bhopal \| 24 Self Drive | verna 2025 sedan available for self-drive rental in Bhopal. Check specifications, daily rate and date-specific availability with 24 Self Drive. | Verna self-drive rental in Bhopal; sedan |
| `/cars/honda-city-honda-city-667` | honda city Self Drive Rental in Bhopal \| 24 Self Drive | honda city 2025 sedan available for self-drive rental in Bhopal. Check specifications, daily rate and date-specific availability with 24 Self Drive. | Honda City self-drive rental in Bhopal; sedan |

## Keyword-to-page mapping

| Existing page | Primary keyword | Secondary keywords / intent |
| --- | --- | --- |
| `/` | self drive car rental in Bhopal | self drive car rental; self drive car; self drive car rental near me (answered with actual Bhopal pickup points) |
| `/self-drive-car-rental-bhopal` | self drive car hire Bhopal | car rental without driver Bhopal; monthly self drive car rental Bhopal |
| `/cars` | self drive cars in Bhopal | compare self-drive car categories and listed vehicles |
| `/cars/hatchback` | hatchback on rent in Bhopal | hatchback self-drive rental; compare listed hatchbacks |
| `/cars/sedan` | sedan on rent in Bhopal | sedan self-drive rental; compare listed sedans |
| `/cars/suv` | SUV on rent in Bhopal | SUV self-drive rental; compare seating and listed SUVs |
| `/about` | 24 Self Drive Bhopal | business and service information |
| `/contact` | contact 24 Self Drive Bhopal | rental availability and booking enquiries |
| `/rental-policies` | 24 Self Drive rental policies | booking, pickup and vehicle terms |
| `/blog` | Bhopal self-drive travel guide | trip planning and choosing a car category |
| `/cars/:slug` | the listed vehicle name + self drive rental in Bhopal | that vehicle's make, model and category |

## Implemented on-page targets

The homepage remains the primary landing page for Bhopal self-drive car rental. The existing Bhopal landing URL is retained and now focuses on car hire without a driver and longer bookings, rather than duplicating the homepage's title and H1. Existing Hatchback, Sedan and SUV URLs now use their respective “on rent in Bhopal” phrase, category-specific copy, and customer FAQs.

The category pages link to each other, the all-cars page and individual vehicle details. The FAQ content is server-rendered and represented by matching `FAQPage` JSON-LD. Existing `Organization`, `AutoRental`, `WebSite`, `BreadcrumbList` and vehicle structured data are retained. No new city pages were created.

## Google and business-profile checks

- The public robots.txt observed in the audit allows public pages, disallows `/api/`, and points to the sitemap. The live sitemap listed the existing indexable pages but omitted `/cars/hatchback` while that route was `noindex`.
- No Google site-verification meta tag was present in the public homepage HTML during the audit. Search Console ownership, coverage, indexing and performance cannot be verified from this repository or public HTML. The application supports a verification token in its site settings; an authorized Search Console user must confirm the property and submit the sitemap after deployment.
- The site links to its Google Business Profile, and the same profile URL is included in the `Organization` and `AutoRental` structured data. Default site settings use the name “24 Self Drive” and phone `+91 93032 59841`; structured business data and the contact page use the shared site settings. The actual Google Business Profile name, phone, address and website were not independently verified, so confirm these values in the profile before making external changes.
- Longer-term rental is mapped to the existing Bhopal hire page, but public vehicle pages currently emphasize daily rates. Confirm the monthly rate, period, mileage and availability terms with the business before publishing monthly prices or making stronger monthly-rental claims.
- No ranking or traffic improvement is claimed. Recheck live metadata, robots.txt, sitemap inclusion and Search Console indexing after the changes are deployed.
