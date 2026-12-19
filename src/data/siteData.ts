export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  category: GalleryCategory;
  description: string;
  ctaLabel: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  featured?: boolean;
}

export type GalleryCategory =
  | 'All'
  | 'Junk Removal'
  | 'Jobsite Cleanup'
  | 'Moving Assistance'
  | 'Landscaping'
  | 'Seasonal';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  caption: string;
  image: string;
  imageAlt: string;
  objectPosition: string;
  span: 'wide' | 'tall' | 'standard';
}

export interface ValuePillar {
  id: string;
  title: string;
  description: string;
  iconKey: 'map-pin' | 'shield' | 'layers' | 'handshake';
}

export const BUSINESS_INFO = {
  name: 'RL Junk Removal',
  alternateName: 'Carr Total Home Solutions',
  location: 'Maryville, Tennessee',
  phoneDisplay: '+1 865-257-2193',
  phoneHref: 'tel:+18652572193',
  email: 'raycarr@rljunk.com',
  emailHref: 'mailto:raycarr@rljunk.com',
  facebookUrl: 'https://www.facebook.com/',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Maryville,+Tennessee',
  logoUrl: '/assets/aistudio/732011225_122206503926380035_6896679165381326377_n_10891b3b.jpg',
} as const;

export const HERO_MEDIA = {
  image: '/src/assets/images/hero_junk_truck_1797690072712.jpg',
  alt: 'Dark forest green and charcoal junk removal truck parked cleanly in the driveway of an East Tennessee craftsman home',
};

export const ABOUT_MEDIA = {
  image: '/src/assets/images/service_landscaping_1797690074019.jpg',
  alt: 'Well-maintained residential property in East Tennessee with freshly mowed lawn, dark mulch beds, and natural stone walkway',
};

export const NAV_LINKS = [
  {label: 'Home', href: '#home'},
  {label: 'Services', href: '#services'},
  {label: 'About', href: '#about'},
  {label: 'Our Work', href: '#work'},
  {label: 'Contact', href: '#contact'},
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'junk-removal',
    number: '01.',
    title: 'Junk Removal',
    category: 'Junk Removal',
    description:
      'Clear out unwanted clutter and reclaim your space with convenient junk removal assistance.',
    ctaLabel: 'Request a Quote',
    image: '/src/assets/images/service_junk_removal_1797690073056.jpg',
    imageAlt: 'Organized residential junk removal loading beside a heavy-duty utility trailer in a clean driveway',
    imagePosition: 'object-center',
    featured: true,
  },
  {
    id: 'jobsite-cleanup',
    number: '02.',
    title: 'Jobsite Cleanup',
    category: 'Jobsite Cleanup',
    description:
      'Keep your project moving with property and jobsite cleanup assistance.',
    ctaLabel: 'Request a Quote',
    image: '/src/assets/images/service_jobsite_cleanup_1797690072005.jpg',
    imageAlt: 'Freshly swept residential construction jobsite with neatly stacked lumber and organized debris container outside',
    imagePosition: 'object-center',
  },
  {
    id: 'moving-assistance',
    number: '03.',
    title: 'Moving Assistance',
    category: 'Moving Assistance',
    description:
      "Get an extra helping hand when it's time to move, organize, or transport belongings.",
    ctaLabel: 'Request a Quote',
    image: '/src/assets/images/service_moving_assistance_1797690073851.jpg',
    imageAlt: 'Moving boxes, quilted moving blankets on a wooden dolly, and a wrapped armchair staged on a residential porch',
    imagePosition: 'object-center',
  },
  {
    id: 'landscaping',
    number: '04.',
    title: 'Landscaping',
    category: 'Landscaping',
    description:
      'Give your outdoor space a cleaner, more attractive appearance.',
    ctaLabel: 'Request a Quote',
    image: '/src/assets/images/service_landscaping_1797690074019.jpg',
    imageAlt: 'Freshly mowed lawn with crisp striping, edged mulch garden beds, and stone front walkway at golden hour',
    imagePosition: 'object-center',
  },
  {
    id: 'seasonal-services',
    number: '05.',
    title: 'Seasonal Services',
    category: 'Seasonal',
    description:
      'Explore seasonal property services, including Christmas light installation when available.',
    ctaLabel: 'Contact Us',
    image: '/src/assets/images/service_seasonal_lights_1797690072516.jpg',
    imageAlt: 'Warm-white Christmas roofline light installation on a two-story craftsman home at twilight',
    imagePosition: 'object-center',
  },
];

export const SERVICE_OPTIONS = [
  'Junk Removal',
  'Jobsite Cleanup',
  'Moving Assistance',
  'Landscaping',
  'Seasonal Services (Christmas Lights)',
  'Multiple / General Property Service',
] as const;

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Junk Removal',
  'Jobsite Cleanup',
  'Moving Assistance',
  'Landscaping',
  'Seasonal',
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'work-junk-truck',
    title: 'Residential Driveway & Hauling Setup',
    category: 'Junk Removal',
    caption:
      'Illustrative visual representing driveway-ready hauling and careful residential property access.',
    image: '/src/assets/images/hero_junk_truck_1797690072712.jpg',
    imageAlt: 'Dark green and charcoal hauling truck parked neatly on a residential driveway in East Tennessee',
    objectPosition: 'object-center',
    span: 'wide',
  },
  {
    id: 'work-jobsite',
    title: 'Renovation Interior Cleanup',
    category: 'Jobsite Cleanup',
    caption:
      'Illustrative visual showing neatly stacked materials and swept work areas during renovation cleanup.',
    image: '/src/assets/images/service_jobsite_cleanup_1797690072005.jpg',
    imageAlt: 'Clean swept framing interior with stacked lumber and outdoor debris container',
    objectPosition: 'object-center',
    span: 'tall',
  },
  {
    id: 'work-moving',
    title: 'Porch Staging & Moving Prep',
    category: 'Moving Assistance',
    caption:
      'Illustrative visual highlighting organized packing, furniture protection, and careful loading support.',
    image: '/src/assets/images/service_moving_assistance_1797690073851.jpg',
    imageAlt: 'Organized kraft boxes, moving blankets on dolly, and wrapped armchair on covered porch',
    objectPosition: 'object-center',
    span: 'standard',
  },
  {
    id: 'work-landscaping',
    title: 'Curb Appeal & Lawn Care',
    category: 'Landscaping',
    caption:
      'Illustrative visual showing clean bed edging, lawn striping, and refreshed walkway presentation.',
    image: '/src/assets/images/service_landscaping_1797690074019.jpg',
    imageAlt: 'Manicured green lawn with fresh mulch borders and stone path',
    objectPosition: 'object-left',
    span: 'standard',
  },
  {
    id: 'work-junk-trailer',
    title: 'Organized Clutter Load-Out',
    category: 'Junk Removal',
    caption:
      'Illustrative visual depicting sorted household items being loaded cleanly for removal.',
    image: '/src/assets/images/service_junk_removal_1797690073056.jpg',
    imageAlt: 'Household furniture and boxes neatly arranged beside a utility trailer in a clean driveway',
    objectPosition: 'object-right',
    span: 'standard',
  },
  {
    id: 'work-seasonal',
    title: 'Holiday Roofline Lighting',
    category: 'Seasonal',
    caption:
      'Illustrative visual showing seasonal warm-white Christmas roofline lighting at twilight.',
    image: '/src/assets/images/service_seasonal_lights_1797690072516.jpg',
    imageAlt: 'Craftsman house lit with warm white Christmas lights along roofline and porch wreaths',
    objectPosition: 'object-center',
    span: 'wide',
  },
];

export const VALUE_PILLARS: ValuePillar[] = [
  {
    id: 'local',
    title: 'Local and Independent',
    description: 'A locally operated business serving its community.',
    iconKey: 'map-pin',
  },
  {
    id: 'care',
    title: 'Care for Your Property',
    description: "The company takes pride in respecting customers' property.",
    iconKey: 'shield',
  },
  {
    id: 'versatile',
    title: 'Versatile Services',
    description: 'Multiple property-related services from one local team.',
    iconKey: 'layers',
  },
  {
    id: 'personal',
    title: 'Personal Attention',
    description: 'A small-business approach focused on customer service.',
    iconKey: 'handshake',
  },
];

export const CONFIRMED_SERVICE_AREAS = ['Maryville, Tennessee'] as const;
