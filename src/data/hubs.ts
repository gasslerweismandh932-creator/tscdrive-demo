export interface HubBreadcrumb {
  label: string;
  href?: string;
}

export interface HubHighlight {
  tag: string;
  title: string;
  desc: string;
}

export interface HubMediaCard {
  title: string;
  caption: string;
  img: string;
  video?: string;
}

export interface HubTable {
  heading: string;
  headers: string[];
  rows: string[][];
}

export interface HubRelatedLink {
  tag: string;
  title: string;
  desc: string;
  href: string;
}

export interface HubFaq {
  q: string;
  a: string;
}

export interface HubPageConfig {
  key: string;
  pathname: string;
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  lead: string;
  heroImage: string;
  heroVideo?: string;
  breadcrumbs: HubBreadcrumb[];
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  highlightsEyebrow: string;
  highlightsHeading: string;
  highlights: HubHighlight[];
  mediaCards?: HubMediaCard[];
  table?: HubTable;
  relatedLinks: HubRelatedLink[];
  complianceNote: string;
  faqs: HubFaq[];
}

export const HUBS: Record<string, HubPageConfig> = {
  'for-business': {
    key: 'for-business',
    pathname: '/for-business/',
    title: 'Automotive Smart Film Supplier for Tint Shops & Distributors',
    description:
      'B2B automotive PDLC smart film supply programs for window tint shops, detailing studios, van upfitters, and regional distributors.',
    eyebrow: 'B2B PARTNER HUB · AUTOMOTIVE SMART FILM SUPPLIER',
    h1: 'Automotive Smart Film Supply Built for Professional Shops',
    lead: 'TSCDRIVE supplies three distinct aftermarket PDLC kit architectures, dry-fit installation documentation, and sample evaluation units for commercial auto glass and tint businesses.',
    heroImage: '/images/demo-v2/real-showroom.jpg',
    heroVideo: '/videos/demo-v2/demo-3tone-compare.mp4',
    breadcrumbs: [{ label: 'Home', href: '/' }, { label: 'For Business' }],
    primaryCta: { label: 'Request Sample Kit →', href: '/contact/' },
    secondaryCta: { label: 'Explore 3 Kit Lines', href: '/products/' },
    highlightsEyebrow: 'COMMERCIAL PROGRAMS',
    highlightsHeading: 'Three dedicated B2B pathways',
    highlights: [
      {
        tag: 'INSTALLERS',
        title: 'Window Tint & PPF Studios',
        desc: 'Add high-ticket switchable sunroof and van partition upgrades alongside ceramic tint and PPF packages.',
      },
      {
        tag: 'WHOLESALE',
        title: 'Bulk & Multi-Kit Procurement',
        desc: 'Standardized 2-door, 4-door, and 75 × 150 cm large-format kits with clear hardware and battery shipping notes.',
      },
      {
        tag: 'DISTRIBUTION',
        title: 'Regional Distributors',
        desc: 'Structured product documentation, unwatermarked visual media, and transparent compliance positioning.',
      },
    ],
    mediaCards: [
      {
        title: '3-Tone Live Showroom Comparison',
        caption: 'Compare White, Light Black, and Deep Black switching side by side before stocking.',
        img: '/images/demo-v2/poster-3tone.jpg',
        video: '/videos/demo-v2/demo-3tone-compare.mp4',
      },
      {
        title: 'Showroom Demo Glass Panels',
        caption: '12V tabletop demo glass helps walk-in customers experience instant privacy on the spot.',
        img: '/images/demo-v2/real-showroom.jpg',
      },
      {
        title: 'Complete 0.45 mm Kit Hardware',
        caption: 'Pre-matched controller, wiring harness, copper busbar leads, and wireless remote.',
        img: '/images/demo-v2/kit-flatlay.jpg',
      },
    ],
    relatedLinks: [
      {
        tag: 'P0 · B2B',
        title: 'Wholesale & Bulk Supply',
        desc: 'Tiered procurement workflow, kit bundling, and air-freight battery compliance.',
        href: '/for-business/wholesale/',
      },
      {
        tag: 'P0 · INSTALLERS',
        title: 'Installer Partner Program',
        desc: 'Dry-fit training checklist, demo stand guidance, and shop onboarding workflow.',
        href: '/for-business/installer-program/',
      },
      {
        tag: 'P1 · REGIONAL',
        title: 'Regional Distributors',
        desc: 'Territory evaluation for North America, Middle East, and European automotive markets.',
        href: '/for-business/distributors/',
      },
    ],
    complianceNote:
      'TSCDRIVE operates as a commercial aftermarket automotive smart film brand and technical resource. OEM or factory-direct claims are strictly gated until verified manufacturing documentation is published.',
    faqs: [
      {
        q: 'Can our shop order a single evaluation kit before committing to bulk inventory?',
        a: 'Yes. Most tint studios start with one evaluation kit or tabletop demo glass unit to verify dry-fit workflow and customer demand.',
      },
      {
        q: 'Are wholesale prices published publicly?',
        a: 'No. Pricing depends on kit architecture, sheet count, and destination freight terms. Request a quote via the contact page.',
      },
    ],
  },

  'for-business/wholesale': {
    key: 'for-business/wholesale',
    pathname: '/for-business/wholesale/',
    title: 'PDLC Smart Film Wholesale & Bulk Automotive Kits',
    description:
      'Wholesale procurement guide for aftermarket automotive PDLC smart film kits in 50 × 100 cm and 75 × 150 cm formats across White, Light Black, and Deep Black.',
    eyebrow: 'WHOLESALE · PDLC SMART FILM WHOLESALE',
    h1: 'PDLC Smart Film Wholesale for Automotive Buyers',
    lead: 'Streamlined bulk ordering across three zero-overlap kit lines with clear packaging documentation, corrected imperial/metric dimensions, and international air-freight readiness.',
    heroImage: '/images/demo-v2/kit-flatlay.jpg',
    breadcrumbs: [
      { label: 'Home', href: '/' },
      { label: 'For Business', href: '/for-business/' },
      { label: 'Wholesale' },
    ],
    primaryCta: { label: 'Request Wholesale Quote →', href: '/contact/' },
    secondaryCta: { label: 'Compare All 3 Kits', href: '/products/' },
    highlightsEyebrow: 'PROCUREMENT CLARITY',
    highlightsHeading: 'Built to eliminate downstream shop surprises',
    highlights: [
      {
        tag: 'ZERO SKU OVERLAP',
        title: '3 Clean Kit Architectures',
        desc: 'Independent MODEL-D (2/4-door), Synchronous 1-to-4 (2/4-door), and 75 × 150 cm Large Format.',
      },
      {
        tag: 'AIR-FREIGHT READY',
        title: 'CR2032 Battery Policy',
        desc: 'Remotes ship without CR2032 3V coin batteries to prevent customs and airline dangerous-goods holds.',
      },
      {
        tag: 'HONEST SPECS',
        title: 'Verified Physical Dimensions',
        desc: 'All spec sheets reflect verified 50 × 100 cm (19.69 × 39.37 in) and 75 × 150 cm sizes at 0.45 mm thickness.',
      },
    ],
    table: {
      heading: 'Wholesale Kit Lineup Comparison',
      headers: ['Kit Line', 'Sheet Size', 'Controller Type', 'Film Tones'],
      rows: [
        ['Independent Control (MODEL-D)', '50 × 100 cm (2 or 4 sheets)', '1 DC 12V→AC 60V box per window + 10-key remote', 'White / Light Black / Deep Black'],
        ['Synchronous Control (1-to-4)', '50 × 100 cm (2 or 4 sheets)', '1 centralized 1-to-4 box + 3-key remote', 'White / Light Black / Deep Black'],
        ['Large-Format Rear & Roof', '75 × 150 cm (1 oversized sheet)', 'Single-zone DC 12V→AC 60V box + remote', 'White / Light Black / Deep Black'],
      ],
    },
    relatedLinks: [
      {
        tag: 'PRODUCT 01',
        title: 'Independent Control Kit (MODEL-D)',
        desc: 'Per-window control boxes for luxury vans and multi-zone installs.',
        href: '/products/independent-control-kit/',
      },
      {
        tag: 'PRODUCT 02',
        title: 'Synchronous Control Kit (1-to-4)',
        desc: 'Centralized controller for faster shop installation.',
        href: '/products/synchronous-control-kit/',
      },
      {
        tag: 'PRODUCT 03',
        title: 'Large-Format Rear & Roof Kit',
        desc: '75 × 150 cm single sheet for panoramic roofs and partitions.',
        href: '/products/large-format-rear-roof-kit/',
      },
    ],
    complianceNote:
      'Optical VLT, haze, and UV rejection numbers are not fabricated on wholesale spec sheets; independent physical meter figures will be added once verified.',
    faqs: [
      {
        q: 'Can we mix film tones (White, Light Black, Deep Black) in one wholesale order?',
        a: 'Yes. Specify your desired split across kit architectures and film tones in your inquiry notes.',
      },
      {
        q: 'Why are CR2032 batteries excluded from shipments?',
        a: 'International air carriers restrict loose lithium coin cells. Excluding them prevents customs delays and lets shops install fresh local cells.',
      },
    ],
  },

  'for-business/installer-program': {
    key: 'for-business/installer-program',
    pathname: '/for-business/installer-program/',
    title: 'Smart Tint Installer Partner Program for Auto Shops',
    description:
      'Partner program for window tint shops, detailing studios, and van upfitters adopting dry-fit automotive PDLC smart film kits.',
    eyebrow: 'INSTALLER PROGRAM · SMART TINT INSTALLERS',
    h1: 'Built for Window Tint Shops, PPF Studios & Van Upfitters',
    lead: 'Turn walk-in tint consultations into high-value panoramic roof and cabin privacy builds with dry-fit installation checklists, bench demo kits, and honest compliance guidance.',
    heroImage: '/images/demo-v2/poster-reel-04.jpg',
    heroVideo: '/videos/demo-v2/demo-remote-stage.mp4',
    breadcrumbs: [
      { label: 'Home', href: '/' },
      { label: 'For Business', href: '/for-business/' },
      { label: 'Installer Program' },
    ],
    primaryCta: { label: 'Apply for Shop Sample →', href: '/contact/' },
    secondaryCta: { label: 'Read Dry-Fit Guide', href: '/installation/' },
    highlightsEyebrow: 'SHOP ENABLEMENT',
    highlightsHeading: 'What partnering shops need on day one',
    highlights: [
      {
        tag: 'SHOWROOM DEMO',
        title: '12V Tabletop Demo Unit',
        desc: 'Show live clear-to-frosted remote switching at the front counter so customers grasp the upgrade in 5 seconds.',
      },
      {
        tag: 'DRY-FIT WORKFLOW',
        title: 'Clear Shop SOPs',
        desc: 'Explicit dry-fit temperature window (10°C–35°C), 2–3 mm edge clearance, busbar protection, and neutral silicone sealing.',
      },
      {
        tag: 'RISK REDUCTION',
        title: 'Compliance-First Pitch',
        desc: 'Lead with panoramic roofs and van partitions first rather than risking citations on front windshields.',
      },
    ],
    mediaCards: [
      {
        title: 'Dry-Fit Squeegee, Trimming & Power Test',
        caption: 'Unwatermarked English walkthrough: single-direction squeegeeing, sharp-blade edge trimming, and live ON/OFF verification.',
        img: '/images/demo-v2/poster-install-dryfit.jpg',
        video: '/videos/demo-v2/install-dryfit-full.mp4',
      },
      {
        title: 'Door Panel Controller & Harness Routing',
        caption: 'Real shop footage showing film mounting, controller placement inside the door, and harness routing.',
        img: '/images/demo-v2/poster-install-wiring.jpg',
        video: '/videos/demo-v2/install-door-wiring.mp4',
      },
    ],
    relatedLinks: [
      {
        tag: 'P0 · INSTALL',
        title: 'Dry-Fit Installation & Electrical Guide',
        desc: 'Full step-by-step wiring, edge sealing, and remote pairing checklist.',
        href: '/installation/',
      },
      {
        tag: 'P0 · ZONE',
        title: 'Panoramic Roofs & Sunroofs',
        desc: 'The highest-demand, lowest-friction glazing zone for tint shops.',
        href: '/applications/sunroof-panoramic-roof/',
      },
      {
        tag: 'P1 · GUIDE',
        title: 'B2B Shop Business Guides',
        desc: 'Positioning, quoting, and workflow checklists for detailing studios.',
        href: '/blog/b2b-business/',
      },
    ],
    complianceNote:
      'Installers remain responsible for verifying state, provincial, or national glazing regulations before modifying any vehicle glass.',
    faqs: [
      {
        q: 'Do installers need wet slip solution like traditional window tint?',
        a: 'No. PDLC smart film must be dry-fitted onto clean, dry glass. Soapy water can damage the ITO conductive layer and busbar.',
      },
      {
        q: 'Which kit is fastest for a shop bay to wire?',
        a: 'The Synchronous Control Kit (1-to-4 box) minimizes door-panel controller mounting compared to four separate boxes.',
      },
    ],
  },

  'for-business/distributors': {
    key: 'for-business/distributors',
    pathname: '/for-business/distributors/',
    title: 'Regional Automotive Smart Film Distributors',
    description:
      'Regional distribution evaluation for North America, Middle East, and European automotive aftermarket smart film partners.',
    eyebrow: 'REGIONAL DISTRIBUTION · SMART FILM DISTRIBUTORS',
    h1: 'Regional Distribution Partnerships for Automotive Smart Film',
    lead: 'We work with automotive aftermarket distributors serving tint networks, luxury van converters, and specialty glass installers across high-sun and luxury vehicle markets.',
    heroImage: '/images/demo-v2/hero-car.jpg',
    breadcrumbs: [
      { label: 'Home', href: '/' },
      { label: 'For Business', href: '/for-business/' },
      { label: 'Distributors' },
    ],
    primaryCta: { label: 'Discuss Regional Supply →', href: '/contact/' },
    secondaryCta: { label: 'Wholesale Kit Specs', href: '/for-business/wholesale/' },
    highlightsEyebrow: 'DISTRIBUTOR FIT',
    highlightsHeading: 'Structured for multi-shop regional networks',
    highlights: [
      {
        tag: 'CLEAN CATALOG',
        title: 'Three Non-Overlapping SKUs',
        desc: 'Easy inventory forecasting across 2/4-door side sets and 75 × 150 cm large-format sheets.',
      },
      {
        tag: 'UNWATERMARKED MEDIA',
        title: 'Ready-to-Use Visual Proof',
        desc: 'Real site footage, cabin comparisons, and clean white-background kit imagery for dealer portals.',
      },
      {
        tag: 'HONEST POSITIONING',
        title: 'Defensible Technical Claims',
        desc: 'Zero fabricated lab numbers or blanket legality promises that create dealer liability.',
      },
    ],
    relatedLinks: [
      {
        tag: 'P0 · WHOLESALE',
        title: 'Wholesale & Bulk Supply',
        desc: 'Review kit dimensions, controller differences, and shipping policies.',
        href: '/for-business/wholesale/',
      },
      {
        tag: 'P1 · COMMERCIAL',
        title: 'RV, Van & Commercial Vehicles',
        desc: 'High-ticket upfitter segment for Sprinter and VIP MPV converters.',
        href: '/applications/rv-van-commercial-vehicles/',
      },
      {
        tag: 'P0 · COST',
        title: 'Cost & Buying Guides',
        desc: 'Budgeting frameworks and kit selection trade-offs.',
        href: '/blog/cost-buying-guides/',
      },
    ],
    complianceNote:
      'Distribution terms, MOQs, and territory frameworks are evaluated individually via direct B2B inquiry. No automated exclusivity claims are implied on this page.',
    faqs: [
      {
        q: 'Which regions are highest priority for automotive smart film distribution?',
        a: 'High-sun and luxury customization hubs across North America, the Middle East, Europe, and Australia.',
      },
    ],
  },

  applications: {
    key: 'applications',
    pathname: '/applications/',
    title: 'Switchable Privacy Film for Cars — Vehicle Applications',
    description:
      'Explore automotive smart film applications ordered by compliance priority: panoramic sunroofs, luxury van partitions, and rear cabin privacy zones.',
    eyebrow: 'VEHICLE APPLICATIONS · SWITCHABLE PRIVACY FILM FOR CARS',
    h1: 'Where Automotive Smart Film Performs Best',
    lead: 'Not every piece of vehicle glass carries the same technical or legal considerations. We organize retrofit applications from lowest-friction overhead glazing to specialized commercial cabins.',
    heroImage: '/images/demo-v2/poster-hero-mpv.jpg',
    heroVideo: '/videos/demo-v2/hero-mpv-loop.mp4',
    breadcrumbs: [{ label: 'Home', href: '/' }, { label: 'Applications' }],
    primaryCta: { label: 'Panoramic Roof Guide →', href: '/applications/sunroof-panoramic-roof/' },
    secondaryCta: { label: 'Compare 3 Kit Lines', href: '/products/' },
    highlightsEyebrow: 'PRIORITY ORDER BY GLAZING ZONE',
    highlightsHeading: 'Match the glass zone to the right kit',
    highlights: [
      {
        tag: 'P0 · PRIMARY ZONE',
        title: 'Panoramic Roofs & Sunroofs',
        desc: 'Fixed overhead glass with no moving window tracks. Ideal match for the 75 × 150 cm Large-Format Kit.',
      },
      {
        tag: 'P1 · HIGH-TICKET B2B',
        title: 'Luxury Vans, Sprinters & RVs',
        desc: 'Driver-to-passenger cabin partitions and living-area privacy with zero rattling curtains.',
      },
      {
        tag: 'P1 · REGIONAL REVIEW',
        title: 'Rear Cabin Side Windows',
        desc: 'On-demand rear passenger and parked privacy, installed strictly in line with local glazing laws.',
      },
    ],
    mediaCards: [
      {
        title: 'MPV Panoramic Roof & Side Glass',
        caption: 'Real vehicle footage demonstrating instant roof and cabin switching.',
        img: '/images/demo-v2/poster-hero-mpv.jpg',
        video: '/videos/demo-v2/hero-mpv-loop.mp4',
      },
      {
        title: 'Installed Sedan Side & Roof Switching',
        caption: 'Real installed white sedan toggling glazing on camera.',
        img: '/images/demo-v2/poster-reel-01.jpg',
        video: '/videos/demo-v2/reel-01-car-sunroof.mp4',
      },
      {
        title: 'Nighttime Cabin Outward View',
        caption: 'Real interior perspective filmed inside a vehicle at night.',
        img: '/images/demo-v2/poster-reel-03.jpg',
        video: '/videos/demo-v2/reel-03-night-cabin.mp4',
      },
    ],
    relatedLinks: [
      {
        tag: 'P0 · SUNROOF',
        title: 'Panoramic Roofs & Sunroofs',
        desc: 'Dedicated sizing and dry-fit notes for overhead vehicle glass.',
        href: '/applications/sunroof-panoramic-roof/',
      },
      {
        tag: 'P1 · REAR PRIVACY',
        title: 'Rear Side Privacy Windows',
        desc: 'Comparing Independent MODEL-D vs. Synchronous 1-to-4 kits for side doors.',
        href: '/applications/rear-side-privacy-windows/',
      },
      {
        tag: 'P1 · VANS & RVS',
        title: 'RV, Van & Commercial Vehicles',
        desc: 'Executive partitions and camper privacy without mechanical blinds.',
        href: '/applications/rv-van-commercial-vehicles/',
      },
    ],
    complianceNote:
      'TSCDRIVE does not encourage installing switchable film on front windshields or visibility-critical front side glass without verified regulatory compliance in the target jurisdiction.',
    faqs: [
      {
        q: 'Which vehicle glass area is the safest starting point for a first installation?',
        a: 'Fixed panoramic roofs, sunroofs, and interior van partitions—they avoid movable door-glass track wear. Always verify applicable local glazing regulations before modifying any vehicle glass.',
      },
    ],
  },

  'applications/sunroof-panoramic-roof': {
    key: 'applications/sunroof-panoramic-roof',
    pathname: '/applications/sunroof-panoramic-roof/',
    title: 'Smart Film for Car Sunroof & Panoramic Glass Roofs',
    description:
      'Retrofit PDLC smart film guide for panoramic glass roofs and fixed sunroofs using the 75 × 150 cm oversized kit.',
    eyebrow: 'PRIMARY COMPLIANCE ZONE · SMART FILM FOR CAR SUNROOF',
    h1: 'Smart Film for Car Sunroofs & Panoramic Glass Roofs',
    lead: 'Fixed overhead glazing is the #1 retrofit candidate for aftermarket PDLC film: no moving rubber window channels, instant overhead glare relief, and seamless single-sheet coverage.',
    heroImage: '/images/demo-v2/poster-hero-mpv.jpg',
    heroVideo: '/videos/demo-v2/hero-mpv-loop.mp4',
    breadcrumbs: [
      { label: 'Home', href: '/' },
      { label: 'Applications', href: '/applications/' },
      { label: 'Sunroof & Panoramic Roof' },
    ],
    primaryCta: { label: 'View 75 × 150 cm Roof Kit →', href: '/products/large-format-rear-roof-kit/' },
    secondaryCta: { label: 'Dry-Fit Installation Guide', href: '/installation/' },
    highlightsEyebrow: 'WHY OVERHEAD GLASS WINS',
    highlightsHeading: 'Built for fixed panoramic panels',
    highlights: [
      {
        tag: 'OVERSIZED SHEET',
        title: '75 × 150 cm Continuous Coverage',
        desc: 'Spans wide panoramic panels in a single piece without visible middle seams.',
      },
      {
        tag: 'ZERO TRACK WEAR',
        title: 'No Roll-Down Friction',
        desc: 'Fixed overhead glass protects the 0.45 mm film edges and copper busbar from daily window regulator abrasion.',
      },
      {
        tag: 'CONCEALED ROUTING',
        title: 'Clean Headliner Wiring',
        desc: 'Hide the DC 12V → AC 60V controller and power leads neatly inside existing roof trim.',
      },
    ],
    relatedLinks: [
      {
        tag: 'RECOMMENDED KIT',
        title: 'Large-Format Rear & Roof Kit (75 × 150 cm)',
        desc: 'Dedicated oversized single sheet + single-zone controller.',
        href: '/products/large-format-rear-roof-kit/',
      },
      {
        tag: 'TECHNOLOGY',
        title: 'PDLC vs. SPD Smart Glass',
        desc: 'Compare aftermarket PDLC sunroof retrofits against factory SPD roofs.',
        href: '/technology/pdlc-vs-spd-smart-glass/',
      },
      {
        tag: 'INSTALLATION',
        title: 'Dry-Fit Overhead Installation Guide',
        desc: 'Surface prep, 2–3 mm edge clearance, and busbar protection.',
        href: '/installation/',
      },
    ],
    complianceNote:
      'TSCDRIVE makes no universal legality claim for any glazing zone. Installers and vehicle owners must verify target jurisdiction vehicle glazing rules before installation and never promise unverified heat-rejection percentages.',
    faqs: [
      {
        q: 'Can one 75 × 150 cm sheet cover a dual-pane panoramic roof?',
        a: 'Measure each glass panel carefully. Wide dual-panel roofs may require two separate sheets wired to dedicated channels.',
      },
    ],
  },

  'applications/rear-side-privacy-windows': {
    key: 'applications/rear-side-privacy-windows',
    pathname: '/applications/rear-side-privacy-windows/',
    title: 'Privacy Glass Film for Cars — Rear Side Windows',
    description:
      'Aftermarket switchable PDLC privacy film for rear passenger side windows and parked privacy, comparing independent and synchronous kits.',
    eyebrow: 'REAR CABIN PRIVACY · PRIVACY GLASS FILM FOR CARS',
    h1: 'Switchable Privacy Film for Rear Side Windows',
    lead: 'Deliver on-demand rear passenger privacy for executive sedans, SUVs, and show vehicles while respecting regional glazing regulations and movable-glass engineering limits.',
    heroImage: '/images/demo-v2/real-cabin.jpg',
    breadcrumbs: [
      { label: 'Home', href: '/' },
      { label: 'Applications', href: '/applications/' },
      { label: 'Rear Side Privacy Windows' },
    ],
    primaryCta: { label: 'Independent Control Kit →', href: '/products/independent-control-kit/' },
    secondaryCta: { label: 'Synchronous 1-to-4 Kit', href: '/products/synchronous-control-kit/' },
    highlightsEyebrow: 'KIT SELECTION FOR SIDE GLASS',
    highlightsHeading: 'Independent vs. Synchronous side-door wiring',
    highlights: [
      {
        tag: 'INDEPENDENT MODEL-D',
        title: 'Per-Window Control',
        desc: 'Each rear door gets its own controller so left and right passengers can switch independently.',
      },
      {
        tag: 'SYNCHRONOUS 1-TO-4',
        title: 'One-Button Unified Privacy',
        desc: 'One centralized power box switches all connected rear windows together with simpler wiring.',
      },
      {
        tag: 'EDGE PROTECTION',
        title: 'Movable Glass Precautions',
        desc: 'Leave 2–3 mm perimeter clearance, avoid pinching leads in window tracks, and seal edges with neutral silicone.',
      },
    ],
    relatedLinks: [
      {
        tag: 'PRODUCT 01',
        title: 'Independent Control Kit (MODEL-D)',
        desc: '50 × 100 cm sheets with individual controllers + 10-key remote.',
        href: '/products/independent-control-kit/',
      },
      {
        tag: 'PRODUCT 02',
        title: 'Synchronous Control Kit (1-to-4)',
        desc: '50 × 100 cm sheets with centralized 1-to-4 box + 3-key remote.',
        href: '/products/synchronous-control-kit/',
      },
      {
        tag: 'COMPLIANCE',
        title: 'Legality & Vehicle Fitment Hub',
        desc: 'Jurisdiction-specific glazing considerations for rear vs. front glass.',
        href: '/blog/legality-vehicle-fitment/',
      },
    ],
    complianceNote:
      'Rear side window legality varies by jurisdiction and vehicle class. Never operate switchable film in a frosted state on driving-visibility glass while the vehicle is in motion.',
    faqs: [
      {
        q: 'What sheet size is used for standard rear side doors?',
        a: 'Both Independent and Synchronous kits supply 50 × 100 cm (19.69 × 39.37 in) sheets trimmed to match the glass contour.',
      },
    ],
  },

  'applications/rv-van-commercial-vehicles': {
    key: 'applications/rv-van-commercial-vehicles',
    pathname: '/applications/rv-van-commercial-vehicles/',
    title: 'Smart Tint for Trucks, Luxury Vans, Sprinters & RVs',
    description:
      'Switchable PDLC privacy film for executive van partitions, Sprinter conversions, camper living zones, and commercial specialty vehicles.',
    eyebrow: 'UPFITTERS & FLEETS · SMART TINT FOR TRUCKS & VANS',
    h1: 'Switchable Privacy for Luxury Vans, Sprinters, RVs & Trucks',
    lead: 'Replace rattling mechanical blinds and bulky curtains with instant electric privacy partitions and cabin glass engineered for 12V vehicle electrical systems.',
    heroImage: '/images/demo-v2/real-showroom.jpg',
    breadcrumbs: [
      { label: 'Home', href: '/' },
      { label: 'Applications', href: '/applications/' },
      { label: 'RV, Van & Commercial Vehicles' },
    ],
    primaryCta: { label: 'Request Upfitter Sample →', href: '/contact/' },
    secondaryCta: { label: '75 × 150 cm Partition Kit', href: '/products/large-format-rear-roof-kit/' },
    highlightsEyebrow: 'COMMERCIAL UPFITTER ADVANTAGES',
    highlightsHeading: 'Why conversion shops choose PDLC partitions',
    highlights: [
      {
        tag: 'VIP PARTITIONS',
        title: 'Instant Driver-Cabin Separation',
        desc: 'Switch an interior divider glass from open communication to full frosted privacy in one remote press.',
      },
      {
        tag: 'CAMPER LIVING ZONES',
        title: 'Clean Parked Privacy',
        desc: 'Eliminate dust-collecting blinds in RV sleeping and lounge zones while defaulting to frosted when parked.',
      },
      {
        tag: '12V NATIVE',
        title: 'Direct Vehicle DC 12V Input',
        desc: 'Controllers step vehicle 12V DC to dedicated AC 60V film drive without bulky household inverters.',
      },
    ],
    relatedLinks: [
      {
        tag: 'LARGE FORMAT',
        title: 'Large-Format Rear & Roof Kit (75 × 150 cm)',
        desc: 'Ideal for wide van divider glass and oversized RV windows.',
        href: '/products/large-format-rear-roof-kit/',
      },
      {
        tag: 'MULTI-ZONE',
        title: 'Independent Control Kit (MODEL-D)',
        desc: 'Control multiple rear camper or VIP MPV side windows independently.',
        href: '/products/independent-control-kit/',
      },
      {
        tag: 'B2B SUPPLY',
        title: 'Wholesale & Bulk Supply',
        desc: 'Consistent kit availability for recurring conversion builds.',
        href: '/for-business/wholesale/',
      },
    ],
    complianceNote:
      'All interior partition and exterior glazing retrofits must be verified against applicable commercial and passenger vehicle glazing regulations in the target jurisdiction.',
    faqs: [
      {
        q: 'Can PDLC film run off an auxiliary 12V house battery in a Sprinter or RV?',
        a: 'Yes. The controller accepts standard 12V DC input, making it compatible with fused auxiliary 12V camper circuits.',
      },
    ],
  },

  technology: {
    key: 'technology',
    pathname: '/technology/',
    title: 'Automotive PDLC Film Technology & Optical Engineering',
    description:
      'Technical center covering 5-layer automotive PDLC smart film structure, DC 12V to AC 60V drive architecture, film tones, and PDLC vs. SPD comparisons.',
    eyebrow: 'TECHNOLOGY CENTER · AUTOMOTIVE PDLC FILM',
    h1: 'Automotive PDLC Smart Film Engineering',
    lead: 'Understand how polymer dispersed liquid crystal film switches light scattering, how our three tones differ visually, and where aftermarket PDLC fits compared to factory SPD glass.',
    heroImage: '/images/demo-v2/real-handheld.jpg',
    breadcrumbs: [{ label: 'Home', href: '/' }, { label: 'Technology' }],
    primaryCta: { label: 'How PDLC Works →', href: '/technology/how-pdlc-smart-film-works/' },
    secondaryCta: { label: 'PDLC vs. SPD Glass', href: '/technology/pdlc-vs-spd-smart-glass/' },
    highlightsEyebrow: 'CORE ARCHITECTURE',
    highlightsHeading: 'Verified engineering fundamentals',
    highlights: [
      {
        tag: '5-LAYER STACK',
        title: '0.45 mm Adhesive PDLC Construction',
        desc: 'Protective PET skins, transparent ITO conductive layers, active liquid crystal core, and dry-fit adhesive.',
      },
      {
        tag: 'ELECTRICAL DRIVE',
        title: 'DC 12V → AC 60V Conversion',
        desc: 'Dedicated controllers convert vehicle 12V DC to alternating drive voltage to align liquid crystal droplets.',
      },
      {
        tag: 'HONEST METROLOGY',
        title: 'Zero Fabricated Optical Claims',
        desc: 'Unverified VLT, haze, and UV percentages remain explicitly marked pending physical meter testing.',
      },
    ],
    mediaCards: [
      {
        title: 'Raw Film Power OFF vs. ON',
        caption: 'Unmounted handheld sheet demonstrating immediate scattering-to-clear transition.',
        img: '/images/demo-v2/real-handheld.jpg',
      },
      {
        title: 'Copper Busbar & Electrode Craft',
        caption: 'Micro-level look at the conductive busbar edge and soldered lead assembly.',
        img: '/images/demo-v2/real-busbar.jpg',
      },
      {
        title: '3-Tone Live Showroom Comparison',
        caption: 'Direct visual comparison of White, Light Black, and Deep Black editions.',
        img: '/images/demo-v2/poster-3tone.jpg',
        video: '/videos/demo-v2/demo-3tone-compare.mp4',
      },
    ],
    relatedLinks: [
      {
        tag: 'P1 · PHYSICS',
        title: 'How PDLC Smart Film Works',
        desc: 'Deep dive into liquid crystal alignment, power-off privacy, and AC drive.',
        href: '/technology/how-pdlc-smart-film-works/',
      },
      {
        tag: 'P1 · TONES',
        title: 'Film Colors & Tone Selection',
        desc: 'Visual comparison of White, Light Black, and Deep Black editions.',
        href: '/technology/colors-vlt-black-grey-white/',
      },
      {
        tag: 'P1 · COMPARE',
        title: 'PDLC vs. SPD Smart Glass',
        desc: 'Aftermarket retrofit PDLC film compared against OEM laminated SPD glass.',
        href: '/technology/pdlc-vs-spd-smart-glass/',
      },
    ],
    complianceNote:
      'All unmeasured optical metrics (VLT, Haze, UV, TSER, lifespan) are intentionally withheld until verified by controlled physical instrumentation.',
    faqs: [
      {
        q: 'Why does PDLC film require AC output instead of straight 12V DC?',
        a: 'Alternating current prevents permanent ionic polarization inside the liquid crystal layer and preserves uniform clarity.',
      },
    ],
  },

  'technology/how-pdlc-smart-film-works': {
    key: 'technology/how-pdlc-smart-film-works',
    pathname: '/technology/how-pdlc-smart-film-works/',
    title: 'How Does Smart Tint Work? — 5-Layer PDLC Architecture',
    description:
      'Step-by-step explanation of how automotive PDLC smart tint switches from frosted privacy to clear view via DC 12V to AC 60V controllers.',
    eyebrow: 'HOW IT WORKS · HOW DOES SMART TINT WORK',
    h1: 'How Automotive PDLC Smart Film Works',
    lead: 'Polymer Dispersed Liquid Crystal (PDLC) film traps microscopic liquid crystal droplets inside a polymer matrix sandwiched between two transparent conductive ITO layers.',
    heroImage: '/images/demo-v2/real-handheld.jpg',
    breadcrumbs: [
      { label: 'Home', href: '/' },
      { label: 'Technology', href: '/technology/' },
      { label: 'How PDLC Smart Film Works' },
    ],
    primaryCta: { label: 'Compare Film Tones →', href: '/technology/colors-vlt-black-grey-white/' },
    secondaryCta: { label: 'Dry-Fit Installation Guide', href: '/installation/' },
    highlightsEyebrow: 'OPERATING STATES',
    highlightsHeading: 'Two optical states, zero moving parts',
    highlights: [
      {
        tag: 'POWER OFF · PRIVACY',
        title: 'Disordered Droplets Scatter Light',
        desc: 'Without voltage, liquid crystal droplets orient randomly, scattering incoming light into an opaque frosted privacy state.',
      },
      {
        tag: 'POWER ON · CLEAR',
        title: 'Aligned Droplets Pass Light',
        desc: 'When the controller supplies AC 60V across the ITO layers, droplets align parallel to the electric field and the film turns transparent.',
      },
      {
        tag: 'BUSBAR INTERFACE',
        title: 'Copper Electrode Distribution',
        desc: 'A pre-attached copper busbar distributes uniform voltage along the sheet edge—making dry-fit edge protection critical.',
      },
    ],
    table: {
      heading: '5-Layer Automotive PDLC Film Stack (0.45 mm)',
      headers: ['Layer', 'Component', 'Engineering Function'],
      rows: [
        ['01', 'Outer PET Protective Layer', 'Guards the interior surface against routine cabin contact'],
        ['02', 'Transparent ITO Conductive Layer', 'Distributes uniform electric field across the glass area'],
        ['03', 'Active PDLC Liquid Crystal Core', 'Switches between random scattering (OFF) and aligned clarity (ON)'],
        ['04', 'Second ITO Conductive & Busbar Edge', 'Completes the AC circuit via pre-soldered copper leads'],
        ['05', 'Dry-Fit Optical Adhesive Layer', 'Bonds directly onto clean, dry automotive glass without water'],
      ],
    },
    relatedLinks: [
      {
        tag: 'TONES',
        title: 'White vs. Light Black vs. Deep Black',
        desc: 'How tint tone affects clear appearance and frosted privacy.',
        href: '/technology/colors-vlt-black-grey-white/',
      },
      {
        tag: 'INSTALL',
        title: 'Dry-Fit & Electrical Safety Guide',
        desc: 'Proper 12V wiring and busbar insulation practices.',
        href: '/installation/',
      },
      {
        tag: 'COMPARE',
        title: 'PDLC vs. SPD Smart Glass',
        desc: 'Understanding scattering privacy vs. light-blocking dimming.',
        href: '/technology/pdlc-vs-spd-smart-glass/',
      },
    ],
    complianceNote:
      'Switching response time and off-angle haze figures will be published only after physical sample bench testing.',
    faqs: [
      {
        q: 'Does PDLC film stay clear if the car battery is disconnected?',
        a: 'No. Standard PDLC is normally-opaque (frosted) when unpowered and requires power to remain clear.',
      },
    ],
  },

  'technology/colors-vlt-black-grey-white': {
    key: 'technology/colors-vlt-black-grey-white',
    pathname: '/technology/colors-vlt-black-grey-white/',
    title: 'Black, Light Black & White Electric Window Tint Comparison',
    description:
      'Compare White, Light Black (Grey), and Deep Black automotive PDLC smart film tones with real unwatermarked photos and honest VLT verification status.',
    eyebrow: 'FILM TONES · BLACK ELECTRIC WINDOW TINT FOR CARS',
    h1: 'Choosing Between White, Light Black & Deep Black Smart Film',
    lead: 'All three TSCDRIVE kit architectures are available in three visual tones. Preview real side-by-side footage while keeping optical VLT figures strictly honest until lab verified.',
    heroImage: '/images/demo-v2/poster-3tone.jpg',
    heroVideo: '/videos/demo-v2/demo-3tone-compare.mp4',
    breadcrumbs: [
      { label: 'Home', href: '/' },
      { label: 'Technology', href: '/technology/' },
      { label: 'Colors & Tone Guide' },
    ],
    primaryCta: { label: 'Request 3-Tone Sample →', href: '/contact/' },
    secondaryCta: { label: 'Explore 3 Kit Lines', href: '/products/' },
    highlightsEyebrow: 'THREE FILM EDITIONS',
    highlightsHeading: 'Visual appearance across lighting environments',
    highlights: [
      {
        tag: 'WHITE EDITION',
        title: 'High-Daylight Frosted White',
        desc: 'Bright milky privacy when off and crisp high-clarity look when on—popular for RV cabins and daylight partitions.',
      },
      {
        tag: 'LIGHT BLACK (GREY)',
        title: 'Balanced Smoked Automotive Tone',
        desc: 'Blends naturally with factory privacy glass while maintaining comfortable daytime outward clarity when powered on.',
      },
      {
        tag: 'DEEP BLACK',
        title: 'Maximum Dark-Tint Aesthetic',
        desc: 'Darkest visual profile for show cars, VIP rear cabins, and glare-heavy overhead panoramic roofs.',
      },
    ],
    table: {
      heading: 'Tone Selection Matrix (Honest Metrology Status)',
      headers: ['Edition', 'Visual Character', 'Typical Use Case', 'Lab VLT / Haze Status'],
      rows: [
        ['White', 'Bright neutral clear ↔ milky white frosted', 'Camper living zones, daylight partitions, shop demos', 'Pending unified lab meter test'],
        ['Light Black (Grey)', 'Balanced smoked tint ↔ soft dark frosted', 'Most versatile choice for panoramic roofs & rear glass', 'Pending unified lab meter test'],
        ['Deep Black', 'Dark smoked appearance ↔ deep privacy', 'Show cars, VIP rear zones, glare-heavy roofs', 'Pending unified lab meter test'],
      ],
    },
    relatedLinks: [
      {
        tag: 'PRODUCT 01',
        title: 'Independent Control Kit (MODEL-D)',
        desc: 'Preview White, Light Black, and Deep Black kit photos.',
        href: '/products/independent-control-kit/',
      },
      {
        tag: 'PRODUCT 03',
        title: 'Large-Format Rear & Roof Kit',
        desc: '75 × 150 cm available in all three film tones.',
        href: '/products/large-format-rear-roof-kit/',
      },
      {
        tag: 'LEGALITY',
        title: 'Legality & Vehicle Fitment Hub',
        desc: 'Why combined glass + film VLT matters for local rules.',
        href: '/blog/legality-vehicle-fitment/',
      },
    ],
    complianceNote:
      'Upstream vendor graphics show conflicting VLT figures (e.g., 35% vs. 40% for Light Black). TSCDRIVE refuses to publish unverified optical claims until measured on a calibrated meter.',
    faqs: [
      {
        q: 'Which tone is easiest to sell to tint shop customers?',
        a: 'Light Black (Grey) is typically the most familiar automotive look because it matches factory privacy glass while still switching clearly.',
      },
    ],
  },

  'technology/pdlc-vs-spd-smart-glass': {
    key: 'technology/pdlc-vs-spd-smart-glass',
    pathname: '/technology/pdlc-vs-spd-smart-glass/',
    title: 'PDLC Smart Film vs. SPD Smart Glass for Cars',
    description:
      'Objective technical comparison between aftermarket PDLC switchable privacy film and OEM laminated SPD suspended-particle smart glass.',
    eyebrow: 'TECHNOLOGY COMPARISON · SMART TINT SWITCHABLE GLASS',
    h1: 'PDLC Smart Film vs. SPD Switchable Glass',
    lead: 'Both technologies electronically change vehicle glass appearance, but they solve different problems—and only PDLC film is widely retrofittable onto existing automotive glass.',
    heroImage: '/images/demo-v2/real-cabin.jpg',
    breadcrumbs: [
      { label: 'Home', href: '/' },
      { label: 'Technology', href: '/technology/' },
      { label: 'PDLC vs. SPD Smart Glass' },
    ],
    primaryCta: { label: 'Compare PDLC Kits →', href: '/products/' },
    secondaryCta: { label: 'How PDLC Works', href: '/technology/how-pdlc-smart-film-works/' },
    highlightsEyebrow: 'KEY DIFFERENCES',
    highlightsHeading: 'Privacy scattering vs. factory glass replacement',
    highlights: [
      {
        tag: 'AFTERMARKET RETROFIT',
        title: 'PDLC Applies to Existing Glass',
        desc: 'Dry-fit directly onto existing sunroofs, partitions, or rear glass without replacing factory laminated glass panels.',
      },
      {
        tag: 'OPTICAL BEHAVIOR',
        title: 'True Frosted Privacy vs. Dimming',
        desc: 'PDLC scatters light into an opaque privacy screen when off; SPD primarily darkens tint without full frosted diffusion.',
      },
      {
        tag: 'SHOP ECONOMICS',
        title: 'Accessible Installer Workflow',
        desc: 'Standard 50 × 100 cm and 75 × 150 cm kits allow independent tint shops to offer switchable glazing without OEM tooling.',
      },
    ],
    table: {
      heading: 'Aftermarket PDLC Film vs. OEM SPD Glass',
      headers: ['Dimension', 'Aftermarket PDLC Smart Film (TSCDRIVE)', 'OEM Laminated SPD Glass'],
      rows: [
        ['Installation Path', 'Aftermarket dry-fit retrofit on existing glass', 'Factory-laminated glass replacement'],
        ['Unpowered State', 'Frosted privacy (light scattering)', 'Dark tinted state (light absorption)'],
        ['Target Channel', 'Tint shops, van upfitters, detailing studios', 'Automakers & specialty OEM glass lines'],
        ['Cost & Lead Time', 'Standardized off-the-shelf kits', 'High custom glass tooling & OEM pricing'],
      ],
    },
    relatedLinks: [
      {
        tag: 'SUNROOF',
        title: 'Panoramic Roofs & Sunroofs',
        desc: 'Retrofit fixed overhead glass with our 75 × 150 cm PDLC kit.',
        href: '/applications/sunroof-panoramic-roof/',
      },
      {
        tag: 'PHYSICS',
        title: 'How PDLC Smart Film Works',
        desc: 'Inside the 5-layer liquid crystal stack.',
        href: '/technology/how-pdlc-smart-film-works/',
      },
      {
        tag: 'GUIDES',
        title: 'Technology Comparisons Blog Hub',
        desc: 'Extended technical articles and testing methodology notes.',
        href: '/blog/technology-comparisons/',
      },
    ],
    complianceNote:
      'Comparisons describe general architectural principles without citing unverified lab solar-rejection or haze percentages.',
    faqs: [
      {
        q: 'Can PDLC film be dimmed gradually or is it ON/OFF?',
        a: 'TSCDRIVE kits focus on crisp ON (clear) / OFF (frosted privacy) switching via dedicated DC 12V → AC 60V controllers.',
      },
    ],
  },

  installation: {
    key: 'installation',
    pathname: '/installation/',
    title: 'Automotive Smart Tint Installation & Electrical Guide',
    description:
      'Dry-fit installation checklist for automotive PDLC smart film: clean dry glass at 10°C–35°C, 2–3 mm edge gap, DC 12V to AC 60V wiring, neutral silicone seal, and CR2032 remote pairing.',
    eyebrow: 'INSTALLATION & ELECTRICAL · SMART TINT INSTALLATION',
    h1: 'Dry-Fit Automotive Smart Film Installation Guide',
    lead: 'Unlike conventional wet window tint, PDLC smart film is an active electrical component. Follow these verified dry-fit, wiring, and edge-sealing steps to protect the conductive ITO layer.',
    heroImage: '/images/demo-v2/poster-install-wiring.jpg',
    heroVideo: '/videos/demo-v2/install-door-wiring.mp4',
    breadcrumbs: [{ label: 'Home', href: '/' }, { label: 'Installation' }],
    primaryCta: { label: 'Request Installer Sample →', href: '/contact/' },
    secondaryCta: { label: 'Installer Partner Program', href: '/for-business/installer-program/' },
    highlightsEyebrow: 'NON-NEGOTIABLE SHOP RULES',
    highlightsHeading: 'Three rules that prevent 90% of install failures',
    highlights: [
      {
        tag: 'RULE 01 · DRY FIT',
        title: 'Zero Soapy Water or Slip Solution',
        desc: 'Clean and completely dry the glass at 10°C–35°C. Moisture at the busbar edge can cause shorting or delamination.',
      },
      {
        tag: 'RULE 02 · EDGE GAP',
        title: 'Leave 2–3 mm Clearance + Neutral Seal',
        desc: 'Trim the 0.45 mm film 2–3 mm shy of glass edges and seal exposed perimeters strictly with neutral-cure (non-acidic) silicone.',
      },
      {
        tag: 'RULE 03 · ELECTRICAL',
        title: 'Bench-Test 12V → AC 60V First',
        desc: 'Install a local CR2032 3V cell in the remote, verify switching before peeling the liner, and route leads away from sharp trim.',
      },
    ],
    mediaCards: [
      {
        title: 'Dry-Fit Application, Trimming & Power Check',
        caption: 'Full clean walkthrough: align on dry glass, single-direction bubble removal, sharp-blade trimming, protective liner peel, and live ON/OFF test.',
        img: '/images/demo-v2/poster-install-dryfit.jpg',
        video: '/videos/demo-v2/install-dryfit-full.mp4',
      },
      {
        title: 'Door Panel Mounting & 12V Controller Wiring',
        caption: 'Step-by-step vehicle door mounting, controller placement, and trim reassembly footage.',
        img: '/images/demo-v2/poster-install-wiring.jpg',
        video: '/videos/demo-v2/install-door-wiring.mp4',
      },
      {
        title: 'CR2032 Battery & Remote Notice',
        caption: 'Install a fresh local CR2032 3V coin battery prior to pairing and bench testing.',
        img: '/images/demo-v2/remote-cr2032.jpg',
      },
    ],
    table: {
      heading: 'Pre-Delivery Installation & Electrical Checklist',
      headers: ['Stage', 'Verified Requirement', 'Why It Matters'],
      rows: [
        ['Bench Test', 'Test film + controller on fused 12V DC before peeling liner', 'Confirms continuity and remote pairing prior to adhesion'],
        ['Environment', 'Clean, dust-free bay at 10°C–35°C, zero wet solution', 'Protects ITO coating and prevents edge shorts'],
        ['Trimming', '2–3 mm clearance from glass perimeter; never cut copper busbar', 'Prevents rubber-seal friction and electrode damage'],
        ['Edge Sealing', 'Neutral-cure silicone only (no acidic acetic sealant)', 'Acidic sealants corrode ITO and busbar solder joints'],
        ['Remote Setup', 'Insert local CR2032 3V battery and confirm toggle range', 'Air-freight kits ship without coin batteries'],
      ],
    },
    relatedLinks: [
      {
        tag: 'INSTALLERS',
        title: 'Installer Partner Program',
        desc: 'Demo stands and onboarding support for auto tint shops.',
        href: '/for-business/installer-program/',
      },
      {
        tag: 'TROUBLESHOOTING',
        title: 'Installation & Wiring Guides',
        desc: 'Technical articles on routing, busbars, and shop SOPs.',
        href: '/blog/installation-wiring/',
      },
      {
        tag: 'KITS',
        title: 'Compare All 3 Kit Architectures',
        desc: 'Choose between Independent MODEL-D, Synchronous 1-to-4, and 75 × 150 cm.',
        href: '/products/',
      },
    ],
    complianceNote:
      'Disconnect or fuse 12V vehicle circuits properly during wiring. Do not make unverified labor-time promises; installation duration varies by vehicle trim complexity.',
    faqs: [
      {
        q: 'Can I trim the smart film to fit curved or custom window shapes?',
        a: 'Yes, you can trim the non-busbar edges carefully with a fresh blade while keeping the copper busbar intact and leaving a 2–3 mm perimeter gap.',
      },
      {
        q: 'Why must I use neutral-cure silicone instead of standard hardware silicone?',
        a: 'Acidic (acetoxy) silicones release acetic acid while curing, which can corrode the conductive ITO layer and cause edge clouding.',
      },
    ],
  },

  'blog/b2b-business': {
    key: 'blog/b2b-business',
    pathname: '/blog/b2b-business/',
    title: 'Automotive Smart Film Business & Tint Shop Growth Guides',
    description:
      'Hybrid knowledge hub for window tint shops, PPF studios, and distributors evaluating automotive smart film upsells, demo stands, and supplier vetting.',
    eyebrow: 'BLOG TOPIC HUB · AUTOMOTIVE SMART FILM BUSINESS GUIDE',
    h1: 'B2B Shop Revenue, Quoting & Supplier Evaluation Guides',
    lead: 'Practical playbooks for tint shops and upfitters adding switchable panoramic roof and cabin privacy packages without overpromising unverified specs.',
    heroImage: '/images/demo-v2/real-showroom.jpg',
    breadcrumbs: [
      { label: 'Home', href: '/' },
      { label: 'Blog', href: '/blog/' },
      { label: 'B2B Business' },
    ],
    primaryCta: { label: 'Explore B2B Partner Hub →', href: '/for-business/' },
    secondaryCta: { label: 'All Blog Guides', href: '/blog/' },
    highlightsEyebrow: 'CLUSTER FOCUS',
    highlightsHeading: 'Core commercial topics covered in this hub',
    highlights: [
      {
        tag: 'DEMO CONVERSION',
        title: 'Countertop Demo Glass Strategy',
        desc: 'How a single 12V tabletop demo panel explains switchable privacy faster than brochures.',
      },
      {
        tag: 'KIT SELECTION',
        title: 'Stocking Independent vs. Sync Kits',
        desc: 'Matching controller architecture to VIP van builds versus volume 4-door upgrades.',
      },
      {
        tag: 'VETTING',
        title: 'Honest Supplier Evaluation',
        desc: 'Checking physical dimensions, CR2032 freight rules, and real unwatermarked footage before buying.',
      },
    ],
    relatedLinks: [
      {
        tag: 'B2B HUB',
        title: 'For Business Overview',
        desc: 'Wholesale, installer program, and regional distributor pathways.',
        href: '/for-business/',
      },
      {
        tag: 'COST HUB',
        title: 'Cost & Buying Guides',
        desc: 'Comparing kit architectures and project budgeting.',
        href: '/blog/cost-buying-guides/',
      },
      {
        tag: 'INSTALLERS',
        title: 'Installer Partner Program',
        desc: 'Request a shop evaluation sample.',
        href: '/for-business/installer-program/',
      },
    ],
    complianceNote:
      'Business guides provide operational evaluation frameworks only—never guaranteed shop revenue or ROI promises.',
    faqs: [
      {
        q: 'Where do most tint shops start when adding smart film?',
        a: 'Starting with one tabletop demo unit plus panoramic sunroof retrofits minimizes installation risk while validating local demand.',
      },
    ],
  },

  'blog/installation-wiring': {
    key: 'blog/installation-wiring',
    pathname: '/blog/installation-wiring/',
    title: 'How to Install Electric Window Tint — Wiring & Dry-Fit Guides',
    description:
      'Technical installation and wiring hub covering dry-fit PDLC application, DC 12V to AC 60V controllers, copper busbar protection, and troubleshooting.',
    eyebrow: 'BLOG TOPIC HUB · HOW TO INSTALL ELECTRIC WINDOW TINT',
    h1: 'Professional Installation, Wiring & Troubleshooting Guides',
    lead: 'Engineering-first shop notes on dry-fit preparation, 12V power routing, neutral silicone sealing, and pre-install continuity checks.',
    heroImage: '/images/demo-v2/poster-install-dryfit.jpg',
    heroVideo: '/videos/demo-v2/install-dryfit-full.mp4',
    breadcrumbs: [
      { label: 'Home', href: '/' },
      { label: 'Blog', href: '/blog/' },
      { label: 'Installation & Wiring' },
    ],
    primaryCta: { label: 'Full Installation Hub →', href: '/installation/' },
    secondaryCta: { label: 'All Blog Guides', href: '/blog/' },
    highlightsEyebrow: 'CLUSTER FOCUS',
    highlightsHeading: 'What installers master in this cluster',
    highlights: [
      {
        tag: 'DRY-FIT PREP',
        title: 'Zero-Water Glass Bonding',
        desc: 'Surface prep, ambient temperature (10°C–35°C), and static-dust control without wet slip solution.',
      },
      {
        tag: 'POWER ROUTING',
        title: '12V DC to AC 60V Safety',
        desc: 'Fused power taps, concealed headliner/door harnesses, and avoiding pinch points.',
      },
      {
        tag: 'REMOTE & DIAGNOSTICS',
        title: 'CR2032 Pairing & Bench Testing',
        desc: 'Troubleshooting non-switching panels before peeling adhesive liners.',
      },
    ],
    relatedLinks: [
      {
        tag: 'MAIN SOP',
        title: 'Installation & Electrical Support Hub',
        desc: 'Complete step-by-step dry-fit checklist.',
        href: '/installation/',
      },
      {
        tag: 'KITS',
        title: 'Synchronous Control Kit (1-to-4)',
        desc: 'Simplified centralized wiring for 2-door and 4-door builds.',
        href: '/products/synchronous-control-kit/',
      },
      {
        tag: 'TECH',
        title: 'How PDLC Smart Film Works',
        desc: 'Understanding ITO electrodes and AC drive requirements.',
        href: '/technology/how-pdlc-smart-film-works/',
      },
    ],
    complianceNote:
      'Always follow vehicle electrical safety practices and isolate 12V power while routing leads through door boots or headliners.',
    faqs: [
      {
        q: 'What is the most common mistake traditional tint installers make with PDLC film?',
        a: 'Spraying soapy slip solution onto the glass—moisture can ruin the conductive ITO layer and busbar edges.',
      },
    ],
  },

  'blog/technology-comparisons': {
    key: 'blog/technology-comparisons',
    pathname: '/blog/technology-comparisons/',
    title: 'Automotive Smart Film Comparisons & Optical Technical Guides',
    description:
      'Objective comparisons of PDLC smart film vs. SPD glass, ceramic window tint, and optical testing methodology.',
    eyebrow: 'BLOG TOPIC HUB · AUTOMOTIVE SMART FILM COMPARISONS',
    h1: 'Optical Principles, Material Comparisons & Testing Guides',
    lead: 'Cut through exaggerated marketing claims with transparent explanations of PDLC physics, SPD differences, and physical meter verification standards.',
    heroImage: '/images/demo-v2/real-handheld.jpg',
    breadcrumbs: [
      { label: 'Home', href: '/' },
      { label: 'Blog', href: '/blog/' },
      { label: 'Technology & Comparisons' },
    ],
    primaryCta: { label: 'Technology Center →', href: '/technology/' },
    secondaryCta: { label: 'PDLC vs. SPD Guide', href: '/technology/pdlc-vs-spd-smart-glass/' },
    highlightsEyebrow: 'CLUSTER FOCUS',
    highlightsHeading: 'Technical questions answered transparently',
    highlights: [
      {
        tag: 'PDLC VS SPD',
        title: 'Retrofit Film vs. Factory Glass',
        desc: 'Why independent shops rely on PDLC film while automakers laminate SPD roofs.',
      },
      {
        tag: 'SMART VS TRADITIONAL',
        title: 'Switchable Privacy vs. Static Ceramic Tint',
        desc: 'Comparing active on-demand privacy with fixed-VLT solar window films.',
      },
      {
        tag: 'METROLOGY',
        title: 'Verifying VLT, Haze & UV',
        desc: 'How physical meter testing prevents inaccurate upstream brochure claims.',
      },
    ],
    relatedLinks: [
      {
        tag: 'TECH HUB',
        title: 'Automotive PDLC Technology Center',
        desc: '5-layer construction and electrical fundamentals.',
        href: '/technology/',
      },
      {
        tag: 'TONES',
        title: 'White, Light Black & Deep Black',
        desc: 'Comparing our three visual film editions.',
        href: '/technology/colors-vlt-black-grey-white/',
      },
      {
        tag: 'COMPARE',
        title: 'PDLC vs. SPD Smart Glass',
        desc: 'Full side-by-side comparison table.',
        href: '/technology/pdlc-vs-spd-smart-glass/',
      },
    ],
    complianceNote:
      'All optical comparisons distinguish verified physical facts from unverified laboratory metrics.',
    faqs: [
      {
        q: 'Does smart film replace ceramic tint for heat rejection?',
        a: 'They serve different primary goals—PDLC provides instant switchable privacy; verified TSER/IR metrics for TSCDRIVE lots will be published only after meter testing.',
      },
    ],
  },

  'blog/cost-buying-guides': {
    key: 'blog/cost-buying-guides',
    pathname: '/blog/cost-buying-guides/',
    title: 'Smart Tint Cost & Automotive Buying Guides',
    description:
      'Understand what drives automotive smart tint cost—kit architecture, sheet count, controller type, and dry-fit installation complexity.',
    eyebrow: 'P0 BLOG TOPIC HUB · SMART TINT COST',
    h1: 'Automotive Smart Tint Cost & Kit Buying Guides',
    lead: 'Break down the real hardware and installation factors behind aftermarket switchable tint pricing so shops and buyers can budget accurately.',
    heroImage: '/images/demo-v2/kit-flatlay.jpg',
    breadcrumbs: [
      { label: 'Home', href: '/' },
      { label: 'Blog', href: '/blog/' },
      { label: 'Cost & Buying Guides' },
    ],
    primaryCta: { label: 'Compare All 3 Kits →', href: '/products/' },
    secondaryCta: { label: 'Request Sample Quote', href: '/contact/' },
    highlightsEyebrow: 'COST DRIVERS',
    highlightsHeading: 'What actually determines smart film project cost',
    highlights: [
      {
        tag: 'SHEET FORMAT',
        title: '50 × 100 cm vs. 75 × 150 cm',
        desc: 'Number of panes and oversized roof/rear sheet sizing are the primary material cost variables.',
      },
      {
        tag: 'CONTROLLER TYPE',
        title: 'Independent vs. Centralized 1-to-4',
        desc: 'Per-window controllers add individual zone control; a centralized 1-to-4 box lowers hardware and wiring labor.',
      },
      {
        tag: 'BAY LABOR',
        title: 'Trim & Electrical Routing',
        desc: 'Fixed panoramic roofs and van partitions typically wire faster than four movable side doors.',
      },
    ],
    table: {
      heading: 'Kit Selection by Budget & Project Scope',
      headers: ['Project Goal', 'Recommended Kit', 'Key Cost Advantage'],
      rows: [
        ['Panoramic Roof or Rear Partition', 'Large-Format Kit (75 × 150 cm)', 'Single oversized sheet + single controller'],
        ['Volume 2/4-Door Privacy Upgrade', 'Synchronous Control Kit (1-to-4)', 'One centralized controller reduces wiring bay time'],
        ['VIP MPV / Executive Multi-Zone', 'Independent Control Kit (MODEL-D)', 'Individual per-window control + 10-key remote'],
      ],
    },
    relatedLinks: [
      {
        tag: 'WHOLESALE',
        title: 'Wholesale & Bulk Supply',
        desc: 'Request tiered pricing for tint shops and distributors.',
        href: '/for-business/wholesale/',
      },
      {
        tag: 'PRODUCTS',
        title: 'All Smart Film Kits',
        desc: 'Compare all three TSCDRIVE kit architectures side by side.',
        href: '/products/',
      },
      {
        tag: 'INSTALL',
        title: 'Dry-Fit Installation Guide',
        desc: 'Estimate shop prep and wiring steps accurately.',
        href: '/installation/',
      },
    ],
    complianceNote:
      'Public retail or wholesale prices are not fabricated here; request a formal written quote for current kit and freight pricing.',
    faqs: [
      {
        q: 'Why is aftermarket PDLC film more affordable than OEM switchable glass?',
        a: 'It retrofits onto existing vehicle glass instead of requiring custom-molded laminated OEM glass replacement.',
      },
    ],
  },

  'blog/legality-vehicle-fitment': {
    key: 'blog/legality-vehicle-fitment',
    pathname: '/blog/legality-vehicle-fitment/',
    title: 'Is Electric Window Tint Legal? — Legality & Vehicle Fitment Hub',
    description:
      'Jurisdiction-scoped legal framework and vehicle glazing fitment guide for automotive switchable privacy film across overhead, rear, and driving zones.',
    eyebrow: 'BLOG TOPIC HUB · IS ELECTRIC WINDOW TINT LEGAL',
    h1: 'Automotive Smart Tint Legality & Vehicle Fitment Guide',
    lead: 'There is no single global law for electric window tint. Legality depends on the exact glazing zone, combined VLT/haze, and whether the vehicle is parked or in motion.',
    heroImage: '/images/demo-v2/real-garage.jpg',
    breadcrumbs: [
      { label: 'Home', href: '/' },
      { label: 'Blog', href: '/blog/' },
      { label: 'Legality & Vehicle Fitment' },
    ],
    primaryCta: { label: 'Panoramic Roof Zone →', href: '/applications/sunroof-panoramic-roof/' },
    secondaryCta: { label: 'All Applications', href: '/applications/' },
    highlightsEyebrow: 'COMPLIANCE FRAMEWORK',
    highlightsHeading: 'Evaluating glazing zones responsibly',
    highlights: [
      {
        tag: 'NON-MOVING ZONES',
        title: 'Overhead Roofs & Interior Partitions',
        desc: 'Fixed panoramic sunroofs and behind-driver van partitions avoid movable window track wear; verify applicable local glazing regulations before installation.',
      },
      {
        tag: 'JURISDICTION-SPECIFIC',
        title: 'Rear Side & Rear Windshield',
        desc: 'Rules vary widely by US state, EU/UK MOT rules, and Middle East standards—check local VLT minimums.',
      },
      {
        tag: 'STRICT BOUNDARY',
        title: 'Front Driving-Visibility Glass',
        desc: 'TSCDRIVE never encourages installing or switching opaque film on front windshields or front side glass while driving.',
      },
    ],
    relatedLinks: [
      {
        tag: 'P0 · ZONE',
        title: 'Panoramic Roofs & Sunroofs',
        desc: 'Start with the most compliant overhead vehicle glass zone.',
        href: '/applications/sunroof-panoramic-roof/',
      },
      {
        tag: 'P1 · VANS',
        title: 'RV, Van & Commercial Vehicles',
        desc: 'Interior executive partitions and parked camper living zones.',
        href: '/applications/rv-van-commercial-vehicles/',
      },
      {
        tag: 'TONES',
        title: 'Film Colors & Tone Selection',
        desc: 'Why combined glass + film VLT must be physically measured.',
        href: '/technology/colors-vlt-black-grey-white/',
      },
    ],
    complianceNote:
      'This hub provides general educational frameworks and is not legal advice. Vehicle owners and installers must verify applicable state, provincial, or national glazing laws.',
    faqs: [
      {
        q: 'Is switchable smart tint legal on front windshields?',
        a: 'In most jurisdictions, applying aftermarket opaque or light-scattering film to front windshields is restricted or prohibited. TSCDRIVE does not recommend front-windshield installation.',
      },
    ],
  },
};
