export interface AvvStoryChapter {
  code: string;
  label: string;
  title: string;
  summary: string;
  bullets: string[];
  tools: string[];
  accentNote: string;
}

export interface Project {
  id: string;
  number: string;
  shortName: string;
  name: string;
  title?: string;
  url: string;
  displayUrl: string;
  industry: string;
  location?: string;
  projectType: string;
  services: string[];
  technologies: string[];
  keywords: string[];
  shortDescription: string;
  overview: string;
  requirements: string[];
  image: string;
  featured: boolean;
  mockupTheme: {
    eyebrow: string;
    headline: string;
    primaryCta: string;
    highlights: string[];
    navItems: string[];
    isStore?: boolean;
  };
}

export interface AgencyService {
  number: string;
  title: string;
  description: string;
  deliverables: string[];
}

export const AGENCY_INFO = {
  name: 'Vestal Web Solutions',
  tagline: 'Your Vision. Our Digital Expertise.',
  websiteUrl: 'https://vestalwebsolutions.netlify.app/',
  whatsappDisplay: '+91 7550156797',
  whatsappNumber: '917550156797',
  whatsappLink:
    'https://wa.me/917550156797?text=Hello%20Vestal%20Web%20Solutions%2C%20I%20viewed%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20digital%20project.',
  email: 'info.vestalws@gmail.com',
};

export const TOP_NAV_LINKS = [
  { label: 'Home', href: 'https://vestalwebsolutions.netlify.app/' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Contact', href: '#contact' },
];

export const FOOTER_NAV_LINKS = [
  { label: 'Home', href: 'https://vestalwebsolutions.netlify.app/' },
  { label: 'Clients', href: 'https://vestalwebsolutions.netlify.app/#clients' },
  { label: 'Services', href: 'https://vestalwebsolutions.netlify.app/#services' },
  { label: 'About', href: 'https://vestalwebsolutions.netlify.app/#about' },
  { label: 'Process', href: 'https://vestalwebsolutions.netlify.app/#process' },
  { label: 'Packages', href: 'https://vestalwebsolutions.netlify.app/#packages' },
  { label: 'FAQ', href: 'https://vestalwebsolutions.netlify.app/#faq' },
  { label: 'Contact', href: 'https://vestalwebsolutions.netlify.app/#contact' },
];

export const SERVICES: AgencyService[] = [
  {
    number: '01',
    title: 'Website Development',
    description: 'Custom, responsive and business-focused websites.',
    deliverables: ['Responsive Architecture', 'Service Landing Pages', 'Clear Enquiry Paths'],
  },
  {
    number: '02',
    title: 'WordPress & WooCommerce',
    description: 'Flexible WordPress websites and scalable e-commerce stores.',
    deliverables: ['Custom Layouts', 'Product Catalogues', 'Store Management'],
  },
  {
    number: '03',
    title: 'SEO & AI Visibility',
    description:
      'Technical SEO, on-page optimisation, local SEO and AI search visibility.',
    deliverables: ['On-Page & Local SEO', 'Google Business Profile', 'ChatGPT Business Hub'],
  },
  {
    number: '04',
    title: 'Website Revamp & Optimisation',
    description: 'Modern redesigns, responsive improvements and performance optimisation.',
    deliverables: ['UI Modernisation', 'Mobile Usability', 'Structural Speed Cleanup'],
  },
  {
    number: '05',
    title: 'Digital Marketing',
    description: 'Social media content creation and digital brand support.',
    deliverables: ['Brand Messaging', 'Content Planning', 'Campaign Creative'],
  },
  {
    number: '06',
    title: 'Website Maintenance',
    description: 'Reliable website updates, maintenance and ongoing support.',
    deliverables: ['Core & Plugin Updates', 'Content Revisions', 'Ongoing Monitoring'],
  },
];

export const AVV_STORY_CHAPTERS: AvvStoryChapter[] = [
  {
    code: 'A',
    label: 'Chapter A',
    title: 'Website Development',
    summary:
      'Built a structured, mobile-responsive WordPress website for Singapore residential, commercial, and emergency electrical services.',
    bullets: [
      'WordPress website development using Elementor.',
      'Responsive layouts across mobile, tablet, and desktop screens.',
      'Service-focused landing pages and clear information architecture.',
      'Direct WhatsApp and telephone enquiry pathways.',
    ],
    tools: ['WordPress', 'Elementor', 'Responsive Design'],
    accentNote: 'Designed for immediate mobile access when customers need electrical assistance.',
  },
  {
    code: 'B',
    label: 'Chapter B',
    title: 'Search Engine Optimisation',
    summary:
      'Applied comprehensive on-page, technical, and content SEO focused on high-intent electrical service keywords in Singapore.',
    bullets: [
      'On-page SEO optimisation across service pages.',
      'Technical SEO improvements and heading hierarchy.',
      'Keyword research and service-based keyword targeting.',
      'SEO-friendly page titles, meta descriptions, and content structure.',
    ],
    tools: ['On-Page SEO', 'Technical SEO', 'Keyword Research'],
    accentNote: 'Clean semantic structure connecting real service pages to local search queries.',
  },
  {
    code: 'C',
    label: 'Chapter C',
    title: 'Local SEO',
    summary:
      'Strengthened local search presence through structured Singapore targeting and Google Business Profile management.',
    bullets: [
      'Local SEO optimisation tailored for Singapore.',
      'Google Business Profile setup, management, and optimisation.',
      'Business information and electrical service visibility improvements.',
      'Ongoing monitoring of website, call, and chat interactions.',
    ],
    tools: ['Local SEO', 'Google Business Profile'],
    accentNote: 'Consistent business details supporting discovery across local maps and search.',
  },
  {
    code: 'D',
    label: 'Chapter D',
    title: 'Analytics & Tracking',
    summary:
      'Implemented transparent measurement covering website traffic, search visibility, and real customer enquiry interactions.',
    bullets: [
      'Google Analytics 4 integration for traffic and engagement monitoring.',
      'Google Search Console integration for indexing and search visibility.',
      'WhatsApp click tracking across enquiry buttons.',
      'Phone call click tracking and Google Business Profile reporting.',
    ],
    tools: ['Google Analytics 4', 'Google Search Console', 'Event Tracking'],
    accentNote: 'Factual event tracking focused on real enquiry actions without vanity metrics.',
  },
  {
    code: 'E',
    label: 'Chapter E',
    title: 'AI Visibility',
    summary:
      'Extended business discoverability beyond traditional search engines into modern AI-powered discovery platforms.',
    bullets: [
      'ChatGPT Business Hub verification and integration.',
      'Improvements to structured business information accessibility.',
      'Alignment of service details for AI-powered discovery platforms.',
    ],
    tools: ['ChatGPT Business Hub', 'AI Search Visibility'],
    accentNote: 'Preparing service businesses for how prospective clients discover providers with AI.',
  },
];

export const FEATURED_PROJECTS: Project[] = [
  {
    id: 'avv-electrical',
    number: '01',
    shortName: 'AVV Electrical',
    name: 'AVV Electrical',
    title: 'Building Digital Visibility for Electrical Services.',
    url: 'https://avvelectrical.com/',
    displayUrl: 'avvelectrical.com',
    industry: 'Electrical Services',
    location: 'Singapore',
    projectType: 'Website Development + SEO + AI Visibility',
    services: [
      'WordPress Website Development',
      'Responsive Website Design',
      'On-page SEO',
      'Technical SEO',
      'Keyword Research and Optimisation',
      'Local SEO',
      'Google Business Profile Optimisation',
      'Google Analytics 4 Integration',
      'Google Search Console Integration',
      'WhatsApp and Phone Click Tracking',
      'ChatGPT Business Hub Verification and Integration',
      'AI Visibility Improvements',
    ],
    technologies: [
      'WordPress',
      'Elementor',
      'Google Analytics 4',
      'Google Search Console',
      'Google Business Profile',
      'SEO',
      'ChatGPT Business Hub',
    ],
    keywords: [
      'WordPress',
      'local SEO',
      'Google Business Profile',
      'analytics tracking',
      'AI visibility',
    ],
    shortDescription:
      'A combined digital presence solution bringing together responsive WordPress development, local SEO for Singapore, analytics tracking, and AI search visibility.',
    overview:
      'Developed and optimised the AVV Electrical website to strengthen its online presence in Singapore’s competitive electrical services market. The engagement spanned responsive WordPress development, on-page and technical SEO, Google Business Profile optimisation, GA4 and Search Console tracking, and ChatGPT Business Hub verification for AI search visibility.',
    requirements: [
      'Build a responsive WordPress website tailored to Singapore residential, commercial, and emergency electrical enquiries.',
      'Structure service pages clearly with direct WhatsApp and telephone contact options.',
      'Execute on-page, technical, and local SEO targeting electrical services in Singapore.',
      'Integrate GA4, Search Console, click tracking, and ChatGPT Business Hub verification.',
    ],
    image: '/src/assets/images/avv_electrical_real.jpg',
    featured: true,
    mockupTheme: {
      eyebrow: 'EMA Licensed · Singapore',
      headline: 'Reliable Electrical Contractors for Homes & Businesses',
      primaryCta: 'WhatsApp Now',
      highlights: ['Emergency Services', 'Residential & HDB', 'Commercial & LEW'],
      navItems: ['Home', 'Services', 'Commercial', 'About', 'Contact'],
    },
  },
  {
    id: 'lario-interiors',
    number: '02',
    shortName: 'Lario',
    name: 'Lario Interiors',
    url: 'https://lariointeriors.com/',
    displayUrl: 'lariointeriors.com',
    industry: 'Interior Design',
    location: 'Chennai, India',
    projectType: 'Website Development + SEO',
    services: [
      'WordPress Development',
      'Responsive Website Design',
      'SEO Optimisation',
    ],
    technologies: ['WordPress', 'Elementor', 'SEO'],
    keywords: ['turnkey interiors', 'modular kitchens', 'SEO optimisation'],
    shortDescription:
      'Modern interior design website presenting turnkey residential interiors, modular kitchens, and customized home packages with foundational SEO optimisation.',
    overview:
      'Created a visually structured WordPress and Elementor website for Lario Interiors showcasing modular kitchens, bespoke wardrobes, turnkey residential execution, and home interior packages across devices with clean on-page SEO fundamentals.',
    requirements: [
      'Present residential interior design packages and turnkey services through clear visual sections.',
      'Ensure consistent browsing and enquiry experiences on mobile, tablet, and desktop.',
      'Apply on-page SEO structure covering page headings, metadata, and service keywords.',
    ],
    image: '/src/assets/images/lario_clean.webp',
    featured: true,
    mockupTheme: {
      eyebrow: 'Turnkey Interiors · Est. 2006',
      headline: 'Thoughtfully Crafted Homes & Modular Kitchens',
      primaryCta: 'Explore Designs',
      highlights: ['Modular Kitchens', 'Wardrobe Systems', 'Home Packages'],
      navItems: ['Home', 'Projects', 'Packages', 'Studio', 'Contact'],
    },
  },
  {
    id: 'amaat-india',
    number: '03',
    shortName: 'AMAAT',
    name: 'AMAAT India',
    url: 'https://amaatindia.com/',
    displayUrl: 'amaatindia.com',
    industry: 'Corporate / Business',
    location: 'Chennai, India',
    projectType: 'Corporate Website Development',
    services: ['Corporate Website Development', 'Responsive Design'],
    technologies: ['WordPress'],
    keywords: ['industrial automation', 'motion control', 'mechatronics'],
    shortDescription:
      'Corporate engineering website structuring industrial automation, motion control, mechatronics, and systems integration capabilities for manufacturing leaders.',
    overview:
      'Developed a professional WordPress corporate website for AMAAT India (Advance Machine & Automation Technologies India Pvt. Ltd.), organising multidisciplinary mechatronics, robotics, motion control, and custom engineering solutions from concept to commissioning.',
    requirements: [
      'Organise technical engineering disciplines into clear, scannable corporate sections.',
      'Communicate credibility and end-to-end industrial capability cleanly.',
      'Deliver a responsive WordPress site accessible to decision-makers on any screen.',
    ],
    image: '/src/assets/images/amaat_india_real.jpg',
    featured: true,
    mockupTheme: {
      eyebrow: 'Industrial Automation · Chennai',
      headline: 'Precision Mechatronics & Motion Control Systems',
      primaryCta: 'Our Solutions',
      highlights: ['Motion Control', 'Machine Vision', 'Systems Integration'],
      navItems: ['Company', 'Solutions', 'Industries', 'Engineering', 'Contact'],
    },
  },
  {
    id: 'chennai-chemicals',
    number: '04',
    shortName: 'Chennai Chem',
    name: 'Chennai Chemicals',
    url: 'https://chennaichemicals.in/',
    displayUrl: 'chennaichemicals.in',
    industry: 'Chemical Products',
    location: 'Chennai, India',
    projectType: 'WooCommerce E-commerce Development',
    services: [
      'WooCommerce Development',
      'E-commerce Website',
      'Product Catalogue',
      'Product Management',
    ],
    technologies: ['WordPress', 'WooCommerce'],
    keywords: ['WooCommerce', 'product catalogue', 'hygiene solutions'],
    shortDescription:
      'WooCommerce e-commerce storefront organising home care, hygiene, and commercial cleaning products with streamlined product management workflows.',
    overview:
      'Built an online storefront powered by WordPress and WooCommerce for Chennai Chemicals, allowing retail and bulk buyers to browse and order cleaning and hygiene formulations while giving the team practical product catalogue management.',
    requirements: [
      'Structure home care and commercial cleaning products into clear WooCommerce categories.',
      'Configure cart, checkout, and practical catalogue management workflows.',
      'Ensure smooth mobile browsing for recurring product orders.',
    ],
    image: '/src/assets/images/chennai_chemicals_real.jpg',
    featured: true,
    mockupTheme: {
      eyebrow: 'Home & Commercial Hygiene',
      headline: 'Trusted Cleaning Formulations Delivered Online',
      primaryCta: 'Shop Products',
      highlights: ['Surface Care', 'Air Fresheners', 'Commercial Supply'],
      navItems: ['Shop All', 'Home Care', 'Industrial', 'Bulk Orders', 'Cart'],
      isStore: true,
    },
  },
  {
    id: 'wings-women',
    number: '05',
    shortName: 'Wings Women',
    name: 'Wings Women',
    url: 'https://wings-women.com/',
    displayUrl: 'wings-women.com',
    industry: 'Fashion & Apparel',
    projectType: 'Website Development',
    services: ['Website Development', 'Responsive Design'],
    technologies: ['WordPress'],
    keywords: ['sarees', 'fashion jewellery', 'responsive design'],
    shortDescription:
      'Clean WordPress brand website presenting curated sarees and fashion jewellery collections with clear hierarchy and responsive browsing across devices.',
    overview:
      'Designed and developed a dedicated WordPress website for Wings Women, giving the brand an accessible online showcase for its women’s apparel, festive sarees, and fashion jewellery collections.',
    requirements: [
      'Create an inviting visual layout suited to a women’s fashion brand.',
      'Organise collections and brand details with clear navigation.',
      'Ensure seamless responsiveness across smartphone, tablet, and desktop screens.',
    ],
    image: '/src/assets/images/wings_women_product.jpg',
    featured: true,
    mockupTheme: {
      eyebrow: "Women's Collections",
      headline: 'Timeless Sarees & Curated Fashion Jewellery',
      primaryCta: 'View Collections',
      highlights: ['Festive Sarees', 'Fashion Jewellery', 'Curated Sets'],
      navItems: ['Home', 'Collections', 'Sarees', 'Jewellery', 'Contact'],
    },
  },
  {
    id: 'potento-herbs',
    number: '06',
    shortName: 'Potento Herbs',
    name: 'Potento Herbs Cosmetics',
    url: 'https://www.potentoherbscosmetics.com/',
    displayUrl: 'potentoherbscosmetics.com',
    industry: 'Beauty & Cosmetics',
    location: 'Chennai, India',
    projectType: 'WooCommerce E-commerce Development',
    services: [
      'WooCommerce Development',
      'E-commerce Website',
      'Product Catalogue',
    ],
    technologies: ['WordPress', 'WooCommerce'],
    keywords: ['Ayurvedic skincare', 'WooCommerce', 'product catalogue'],
    shortDescription:
      'Botanical Ayurvedic skincare and cosmetics WooCommerce store organising serums, cleansers, hair elixirs, and bathing bars in a clean online catalogue.',
    overview:
      'Developed a WooCommerce e-commerce website for Potento Herbs Cosmetics, highlighting natural botanical formulations across cleansers, serums, moisturisers, hair elixirs, and artisanal bathing bars.',
    requirements: [
      'Organise skincare and haircare collections into intuitive WooCommerce categories.',
      'Maintain a calm, natural presentation suited to an Ayurvedic beauty brand.',
      'Deliver responsive product pages and smooth mobile shopping usability.',
    ],
    image: '/src/assets/images/potento_herbs_real.jpg',
    featured: true,
    mockupTheme: {
      eyebrow: 'Ayurvedic Botanicals · Chennai',
      headline: 'Natural Herbal Skincare & Daily Elixirs',
      primaryCta: 'Explore Catalogue',
      highlights: ['Face Serums', 'Hair Elixirs', 'Herbal Soaps'],
      navItems: ['Skincare', 'Haircare', 'Bathing Bars', 'About', 'Shop'],
      isStore: true,
    },
  },
  {
    id: 'adorable-hair',
    number: '07',
    shortName: 'Adorable Hair',
    name: 'Adorable Hair Suppliers',
    url: 'https://adorablehairsuppliers.com/',
    displayUrl: 'adorablehairsuppliers.com',
    industry: 'Hair & Beauty Exports',
    location: 'Chennai, India',
    projectType: 'Business Website Development',
    services: ['Business Website Development', 'Responsive Design'],
    technologies: ['WordPress'],
    keywords: ['Indian temple hair', 'cuticle-aligned', 'wholesale exports'],
    shortDescription:
      'WordPress business website presenting ethically sourced Indian temple hair extensions, closures, frontals, and wholesale export offerings.',
    overview:
      'Built a WordPress business website for Adorable Hair Suppliers, a Chennai-based raw human hair manufacturer and exporter, giving international buyers clear visibility into natural cuticle-aligned hair bundles, closures, frontals, and wigs.',
    requirements: [
      'Present wholesale raw hair categories clearly for international salons and buyers.',
      'Communicate ethical sourcing and direct business enquiry pathways.',
      'Build a manageable, responsive WordPress architecture.',
    ],
    image: '/src/assets/images/adorable_hair_real.jpg',
    featured: true,
    mockupTheme: {
      eyebrow: 'Wholesale Exporter · Chennai',
      headline: '100% Natural Cuticle-Aligned Indian Temple Hair',
      primaryCta: 'Wholesale Catalogue',
      highlights: ['Hair Bundles', 'Closures & Frontals', 'Global Supply'],
      navItems: ['Home', 'Raw Hair', 'Closures', 'Wholesale', 'Contact'],
    },
  },
  {
    id: 'wyatts-contracting',
    number: '08',
    shortName: 'Wyatts',
    name: 'Wyatts Contracting',
    url: 'https://wyattscontracting.com/',
    displayUrl: 'wyattscontracting.com',
    industry: 'Construction',
    location: 'North Florida, USA',
    projectType: 'Business Website Development',
    services: ['Business Website Development', 'Responsive Design'],
    technologies: ['WordPress'],
    keywords: ['veteran-owned', 'screen enclosures', 'home remodelling'],
    shortDescription:
      'Responsive WordPress site for a veteran-owned licensed contractor showcasing screen enclosures, sunrooms, gutters, and residential remodelling.',
    overview:
      'Developed a responsive WordPress business website for Wyatt’s Contracting, a veteran-owned licensed contractor in North Florida highlighting outdoor living structures and interior remodelling services.',
    requirements: [
      'Reinforce licensing, veteran-owned trust, and regional North Florida coverage.',
      'Showcase screen enclosures, sunrooms, and kitchen/bath remodelling clearly.',
      'Make estimate requests effortless across mobile and desktop screens.',
    ],
    image: '/src/assets/images/wyatts_contracting_real.jpg',
    featured: true,
    mockupTheme: {
      eyebrow: 'Veteran-Owned · North Florida',
      headline: 'Custom Screen Enclosures & Home Remodelling',
      primaryCta: 'Request Estimate',
      highlights: ['Screen Enclosures', 'Sunrooms & Gutters', 'Kitchen & Bath'],
      navItems: ['Home', 'Enclosures', 'Remodelling', 'Areas', 'Quote'],
    },
  },
];

export const ADDITIONAL_PROJECTS: Project[] = [
  {
    id: 'tekiknow',
    number: '09',
    shortName: 'Tekiknow',
    name: 'Tekiknow',
    url: 'https://www.tekiknow.com/',
    displayUrl: 'tekiknow.com',
    industry: 'Industrial & Engineering',
    location: 'Chennai & Bengaluru, India',
    projectType: 'Corporate Website Development',
    services: ['Corporate Website Development', 'Responsive Design'],
    technologies: ['WordPress'],
    keywords: ['EMI/EMC testing', 'RF shielding', 'anechoic chambers'],
    shortDescription:
      'Engineering website showcasing EMI/EMC testing solutions, RF shielding enclosures, anechoic chambers, and antenna measurement systems.',
    overview:
      'Built a structured WordPress website for Tekiknow Technologies India presenting RF shielded rooms, EMC chambers, and wireless testing systems for automotive, telecom, and defence sectors.',
    requirements: [
      'Present technical EMC/RF chamber specifications clearly.',
      'Deliver responsive navigation for engineering and procurement teams.',
    ],
    image: '/src/assets/images/tekiknow_real.jpg',
    featured: false,
    mockupTheme: {
      eyebrow: 'EMI/EMC & RF Solutions',
      headline: 'Precision Anechoic Chambers & RF Shielding Systems',
      primaryCta: 'View Solutions',
      highlights: ['EMC Chambers', 'RF Shield Boxes', 'Antenna Systems'],
      navItems: ['Home', 'Chambers', 'RF Shielding', 'Testing', 'Contact'],
    },
  },
  {
    id: 'mayuree-home-healthcare',
    number: '10',
    shortName: 'Mayuree Care',
    name: 'Mayuree Home Healthcare',
    url: 'https://mayureehomehealthcare.com/',
    displayUrl: 'mayureehomehealthcare.com',
    industry: 'Healthcare',
    projectType: 'Healthcare Website Development',
    services: ['Website Development', 'Responsive Design'],
    technologies: ['WordPress'],
    keywords: ['home healthcare', 'patient care', 'elder care'],
    shortDescription:
      'Calm, accessible WordPress website built for home healthcare services, structured around clear patient care and enquiry pathways.',
    overview:
      'Designed an easy-to-navigate WordPress healthcare website enabling families to explore home nursing, elder care, and patient support services on any device.',
    requirements: [
      'Ensure reassuring, accessible typography and straightforward service discovery.',
      'Make care enquiries quick from mobile devices.',
    ],
    image: '/src/assets/images/mayuree_healthcare_real.jpg',
    featured: false,
    mockupTheme: {
      eyebrow: 'Dedicated Home Care',
      headline: 'Compassionate Healthcare Support at Home',
      primaryCta: 'Book Care Enquiry',
      highlights: ['Home Nursing', 'Elder Care', 'Patient Support'],
      navItems: ['Home', 'Care Services', 'About', 'Support', 'Contact'],
    },
  },
  {
    id: 'jos-organic',
    number: '11',
    shortName: 'Jos Organic',
    name: 'Jos Organic',
    url: 'https://josorganic.com/',
    displayUrl: 'josorganic.com',
    industry: 'E-commerce & Herbal Wellness',
    location: 'India',
    projectType: 'WooCommerce E-commerce Development',
    services: ['WooCommerce Development', 'E-commerce Website', 'Product Catalogue'],
    technologies: ['WordPress', 'WooCommerce'],
    keywords: ['100% herbal', 'handmade hair care', 'wellness products'],
    shortDescription:
      'Organic e-commerce storefront presenting 100% herbal and handmade hair care, skin care, and traditional wellness food products.',
    overview:
      'Built an online storefront for Jos Organic showcasing herbal hair oils, natural hair packs, skincare essentials, and traditional wellness blends.',
    requirements: [
      'Organise herbal hair, skin, and wellness blends into easy shopping categories.',
      'Deliver a mobile-friendly e-commerce browsing flow.',
    ],
    image: '/src/assets/images/jos_organic_real.jpg',
    featured: false,
    mockupTheme: {
      eyebrow: '100% Herbal & Handmade',
      headline: 'Chemical-Free Hair, Skin & Wellness Essentials',
      primaryCta: 'Shop Organic',
      highlights: ['Herbal Hair Oils', 'Skincare Kits', 'Wellness Blends'],
      navItems: ['Hair Care', 'Skin Care', 'Wellness', 'Combos', 'Shop'],
      isStore: true,
    },
  },
  {
    id: 'occupational-care-services',
    number: '12',
    shortName: 'Occupational Care',
    name: 'Occupational Care Services',
    url: 'https://occupationalcareservices.com/',
    displayUrl: 'occupationalcareservices.com',
    industry: 'Healthcare',
    location: 'Michigan, USA',
    projectType: 'Healthcare Website Development',
    services: ['Website Development', 'Responsive Design'],
    technologies: ['WordPress'],
    keywords: ['occupational health', 'employee safety', 'DOT physicals'],
    shortDescription:
      'WordPress site for an occupational health provider highlighting employee safety, injury care, DOT physicals, and compliance services.',
    overview:
      'Structured a clear, responsive WordPress healthcare website for Occupational Care Services covering onsite and in-clinic workforce medical programs.',
    requirements: [
      'Organise employer safety programs and clinical services clearly.',
      'Support fast mobile access for workforce and clinic inquiries.',
    ],
    image: '/src/assets/images/occupational_care_real.jpg',
    featured: false,
    mockupTheme: {
      eyebrow: 'Workforce Health · USA',
      headline: '24/7 Occupational Health & Employee Safety Care',
      primaryCta: 'Employer Services',
      highlights: ['Injury Care', 'DOT Physicals', 'Health Screenings'],
      navItems: ['Home', 'Services', 'Clinics', 'Employers', 'Contact'],
    },
  },
];

export const ALL_PROJECTS: Project[] = [...FEATURED_PROJECTS, ...ADDITIONAL_PROJECTS];

export const WHY_CHOOSE_STATEMENTS = [
  {
    number: '01',
    title: 'Designed Around Your Business',
    detail:
      'Every layout, message, and user journey is aligned with your audience and commercial objectives.',
  },
  {
    number: '02',
    title: 'Built for Every Screen',
    detail:
      'Fluid responsive experiences tested across mobile, tablet, laptop, and widescreen desktops.',
  },
  {
    number: '03',
    title: 'Optimised for Search Visibility',
    detail:
      'Technical SEO, on-page structure, local search foundations, and AI discovery readiness.',
  },
  {
    number: '04',
    title: 'Focused on Long-Term Growth',
    detail:
      'Maintainable WordPress and WooCommerce builds designed to evolve alongside your business.',
  },
];
