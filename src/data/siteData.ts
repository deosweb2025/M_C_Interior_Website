export interface ServiceItem {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  description: string;
  longDescription: string;
  image: string;
  galleryImages: string[];
  scope: string[];
  highlights: string[];
}

export interface GalleryMediaItem {
  id: string;
  type: 'image' | 'video';
  src: string;
  poster?: string;
  title: string;
  category:
  | 'Residential'
  | 'Modular Kitchen'
  | 'Commercial & Salon'
  | 'False Ceiling & Lighting'
  | 'Exterior & Facade'
  | 'Project Showcase'
  | 'Videos';
  aspect?: 'landscape' | 'portrait' | 'square';
}

export const siteData = {
  company: {
    name: 'M . C . INTERIOR',
    shortName: 'M.C. INTERIOR',
    tagline: 'Complete Interior Solution',
    description:
      'Bespoke residential and commercial interior design, modular kitchens, false ceilings, architectural woodwork, and turnkey execution in Amta, Howrah.',
    establishedLocation: 'Mallick Market, Kalatala, Amta, Howrah',
    storefrontImage: '/images/pic1 (58).jpeg',
  },

  navigation: [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Services', path: '/services' },
    { label: 'Gallery', path: '/gallery' },
    { label: 'Contact', path: '/contact' },
  ],

  contact: {
    primaryPhone: '7044129911',
    secondaryPhone: '9836989373',
    phones: ['7044129911', '9836989373'],
    email: 'mcinterior@gmail.com',
    whatsappNumber: '917044129911',
    whatsappUrl:
      'https://wa.me/917044129911?text=Hello%20M.C.%20Interior%2C%20I%20would%20like%20to%20enquire%20about%20an%20interior%20project.',
  },

  location: {
    addressLine1: 'Mallick Market, Kalatala',
    addressLine2: 'Amta, Howrah, West Bengal — 711401',
    landmark: 'Landmark — Mallick Jewellers',
    fullAddress:
      'Mallick Market, Kalatala, Amta, Howrah (Landmark - Mallick Jewellers), Howrah, West Bengal, 711401',
    city: 'Amta, Howrah',
    state: 'West Bengal',
    pincode: '711401',
    mapUrl: 'https://maps.google.com/maps?q=22.5730261%2C88.0180698&z=17&hl=en',
    mapEmbedUrl:
      'https://maps.google.com/maps?q=22.5730261,88.0180698&z=17&output=embed',
    coordinates: '22.5730261, 88.0180698',
  },

  home: {
    hero: {
      eyebrow: 'Amta, Howrah • Complete Interior Solution',
      heading: 'Spaces Crafted with Architectural Precision.',
      description:
        'From bespoke bedrooms, showrooms, false ceilings, and exterior elevations to custom furniture — M\u00A0.\u00A0C\u00A0.\u00A0INTERIOR crafts timeless turnkey spaces.',
      primaryCta: { label: 'Explore Our Work', path: '/gallery' },
      secondaryCta: { label: 'Book a Consultation', path: '/contact' },
      slides: [
        {
          image: '/images/hero-59.jpg',
          caption: 'Modern Executive Office & Marble Inlay Architecture',
          location: 'Commercial Workspace Interior',
        },
        {
          image: '/images/hero-79.jpg',
          caption: 'Luxury Master Bedroom & 3D Wall Panelling',
          location: 'Bespoke Residential Suite',
        },
        {
          image: '/images/hero-65.jpg',
          caption: 'Luxury Dining Suite, Fluted Wood & Crystal Chandelier',
          location: 'Turnkey Home Interior',
        },
      ],
    },

    aboutPreview: {
      eyebrow: '01 / Studio Philosophy',
      heading: 'Tailored Interiors Built for Everyday Living & Lasting Impressions.',
      description:
        'Based at Mallick Market, Kalatala in Amta, Howrah, M . C . INTERIOR delivers end-to-end interior solutions—blending thoughtful spatial planning, refined materials, and skilled craftsmanship under one roof.',
      pillars: [
        {
          title: 'End-to-End Execution',
          detail:
            'Single-point coordination from layout planning and material selection to site carpentry, lighting, and final handover.',
        },
        {
          title: 'Residential & Commercial',
          detail:
            'Equally experienced in warm family homes, bedrooms, and custom furniture as well as high-impact commercial interiors, retail showrooms, and exterior elevations.',
        },
        {
          title: 'Crafted Detailing',
          detail:
            'Precision CNC jali work, fluted timber panelling, cove lighting, and custom-built storage designed for Indian homes and businesses.',
        },
      ],
      image: '/images/pic1 (76).jpeg',
      secondaryImage: '/images/pic1 (125).jpeg',
    },

    cta: {
      eyebrow: 'Start Your Project',
      heading: 'Ready to Transform Your Space?',
      description:
        'Visit our studio at Mallick Market, Kalatala, Amta (near Mallick Jewellers) or call us directly to discuss your residential or commercial interior.',
    },
  },

  about: {
    eyebrow: 'About M . C . INTERIOR',
    heading: 'Complete Interior Solutions Rooted in Craft & Function.',
    intro:
      'M . C . INTERIOR is a full-service interior design and turnkey execution firm at Mallick Market, Kalatala, Amta, Howrah — crafting residential and commercial spaces that balance warmth, durability, and everyday utility.',
    storyTitle: 'From Concept Sketches to Finished Spaces',
    storyParagraphs: [
      'Every project begins by understanding how you live or work in your space. Whether it is maximizing storage in a compact bedroom, designing an ergonomic modular kitchen, or creating a welcoming reception for a salon or jewellery showroom, our focus stays on clean proportions and honest materials.',
      'Our team handles civil finishing, false ceilings, architectural lighting, custom wardrobes, veneer & laminate panelling, CNC decorative partitions, glass displays, and exterior ACP facade cladding—ensuring seamless quality without the stress of managing multiple contractors.',
    ],
    values: [
      {
        index: '01',
        title: 'Thoughtful Spatial Planning',
        description:
          'Layouts engineered for natural movement, ventilation, smart storage, and clutter-free visual balance.',
      },
      {
        index: '02',
        title: 'Material Integrity',
        description:
          'Carefully selected marine-grade plywood, high-pressure laminates, fluted panels, tempered glass, and warm LED hardware.',
      },
      {
        index: '03',
        title: 'Turnkey Accountability',
        description:
          'Transparent communication, dedicated on-site supervision, and cohesive execution from start to finish.',
      },
      {
        index: '04',
        title: 'Local Accessibility',
        description:
          'Conveniently located in Amta, Howrah with direct phone and studio consultation for projects across Howrah and West Bengal.',
      },
    ],
    studioImages: {
      main: '/images/hero-2.jpg',
      detail: '/images/pic1 (73).jpeg',
      storefront: '/images/hero-3.jpg',
    },
  },

  services: [
    {
      slug: 'residential-interiors',
      index: '01',
      title: 'Residential & Commercial Bedroom Interiors',
      shortTitle: 'Residential & Commercial',
      subtitle: 'Living rooms, master bedrooms, wardrobes & custom TV units',
      description:
        'Warm, cohesive home interiors featuring custom beds, floor-to-ceiling wardrobes, feature walls, and backlit entertainment units.',
      longDescription:
        'We design and execute complete residential and commercial bedroom interiors tailored to your lifestyle. From inviting entrance foyers and living rooms with CNC jali dividers to serene master bedrooms with fluted wood headboards, floating bedside tables, and full-height modular wardrobes, every inch is optimized for comfort and elegance.',
      image: '/images/pic1 (76).jpeg',
      galleryImages: [
        '/images/pic1 (76).jpeg',
        '/images/pic1 (73).jpeg',
        '/images/pic1 (75).jpeg',
        '/images/pic1 (77).jpeg',
        '/images/pic1 (102).jpeg',
        '/images/pic1 (130).jpeg',
      ],
      scope: [
        'Master & Guest Bedroom Design',
        'Living Room & Foyer Panelling',
        'Floor-to-Ceiling Modular Wardrobes',
        'Custom TV & Entertainment Consoles',
        'Study Tables & Dressing Units',
        'Designer Main Doors & Wall Niches',
      ],
      highlights: [
        'Space-maximizing storage built to exact room dimensions',
        'Harmonious blend of wood textures, neutral tones, and warm accent lighting',
        'Durable hardware and smooth soft-close fittings',
      ],
    },
    {
      slug: 'false-ceiling-lighting',
      index: '02',
      title: 'False Ceiling & Architectural Lighting',
      shortTitle: 'Ceiling & Lighting',
      subtitle: 'Gypsum, wooden coffered ceilings, cove LEDs & CNC jali',
      description:
        'Sculptural gypsum and timber coffered ceilings integrated with warm cove lighting, recessed spotlights, and linear profiles.',
      longDescription:
        'Lighting defines the mood of an interior. We design and install multi-layered false ceilings—from clean minimalist gypsum coves with linear LED strips in bedrooms to intricate geometric timber coffered ceilings and backlit CNC jali panels in commercial lounges and showrooms.',
      image: '/images/pic1 (42).jpeg',
      galleryImages: [
        '/images/pic1 (42).jpeg',
        '/images/pic1 (41).jpeg',
        '/images/pic1 (102).jpeg',
        '/images/pic1 (77).jpeg',
        '/images/pic1 (97).jpeg',
      ],
      scope: [
        'POP & Gypsum Cove False Ceilings',
        'Geometric Wooden & Rafter Ceilings',
        'Recessed Linear LED Profile Channels',
        'CNC Cut Backlit Ceiling & Wall Jali',
        'Chandelier & Pendant Point Planning',
        'Concealed Curtain Pelmets',
      ],
      highlights: [
        'Balanced ambient, task, and accent lighting layers',
        'Clean concealed wiring and crisp shadow-gap finishes',
        'Custom ceiling geometry tailored to each room’s proportions',
      ],
    },
    {
      slug: 'exterior-facade-cladding',
      index: '03',
      title: 'Exterior Elevation & Pergola Design',
      shortTitle: 'Exterior & Facade',
      subtitle: 'ACP cladding, HPL louvers, vertical gardens & building fronts',
      description:
        'Modern commercial and residential building elevations featuring ACP cladding, wooden-finish louvers, glass glazing, and terrace pergolas.',
      longDescription:
        'First impressions start from the street. M . C . INTERIOR extends its architectural craftsmanship outdoors with weather-resistant ACP (Aluminium Composite Panel) building elevations, structural glazing, outdoor wooden-finish pergola roofing, and vertical planter walls.',
      image: '/images/pic1 (52).jpeg',
      galleryImages: [
        '/images/pic1 (52).jpeg',
        '/images/pic1 (37).jpeg',
        '/images/pic1 (33).jpeg',
      ],
      scope: [
        'ACP & HPL Exterior Facade Cladding',
        'Commercial Building Front Elevations',
        'Structural Glass & Window Framing',
        'Outdoor Terrace Pergolas & Louvers',
        'Vertical Garden & Planter Screens',
        'Weather-Resistant Exterior Lighting',
      ],
      highlights: [
        'Low-maintenance, weather-resistant exterior materials',
        'Clean modern architectural lines for homes and commercial buildings',
        'Complete structural fabrication and finishing',
      ],
    },
    {
      slug: 'custom-furniture-woodwork',
      index: '04',
      title: 'Custom Furniture, Doors & Partitions',
      shortTitle: 'Bespoke Woodwork',
      subtitle: 'Fluted panels, CNC dividers, designer doors & upholstery',
      description:
        'Made-to-measure furniture, decorative CNC room dividers, fluted wall cladding, and custom upholstered seating.',
      longDescription:
        'Mass-produced furniture rarely fits the exact character or dimensions of a space. Our skilled artisans craft bespoke beds, reception desks, tufted lounge benches, designer flush doors with brass inlays, and intricate CNC-routed partitions that anchor your interior.',
      image: '/images/pic1 (129).jpeg',
      galleryImages: [
        '/images/pic1 (129).jpeg',
        '/images/pic1 (39).jpeg',
        '/images/pic1 (55).jpeg',
        '/images/pic1 (123).jpeg',
        '/images/pic1 (110).jpeg',
      ],
      scope: [
        'Bespoke Beds, Sofas & Lounge Benches',
        'Fluted Wood & Metallic Wall Cladding',
        'CNC Decorative Partitions & Glass Dividers',
        'Custom Veneer & Laminate Flush Doors',
        'Display Shelving & Wall Niches',
        'Commercial Workstations & Counters',
      ],
      highlights: [
        'Built-to-fit joinery with zero wasted corner space',
        'Rich combinations of teak, walnut, matte laminates, and glass',
        'Consistent finish quality across every piece in the room',
      ],
    },
    {
      slug: 'commercial-interiors-showrooms',
      index: '05',
      title: 'Commercial Interiors & Showrooms',
      shortTitle: 'Commercial & Showrooms',
      subtitle: 'Showrooms, corporate offices, retail boutiques & reception lounges',
      description:
        'High-impact commercial interiors and luxury showrooms engineered for brand presence, illuminated product displays, and seamless customer flow.',
      longDescription:
        'Your commercial space is your strongest brand statement. M . C . INTERIOR designs and executes executive offices, jewellery and optical showrooms, retail outlets, and client lounges—complete with custom LED-lit reception desks, backlit display shelving, glass merchandising counters, and durable commercial finishes.',
      image: '/images/hero-59.jpg',
      galleryImages: [
        '/images/hero-59.jpg',
        '/images/pic1 (100).jpeg',
        '/images/pic1 (41).jpeg',
        '/images/pic1 (44).jpeg',
        '/images/pic1 (129).jpeg',
      ],
      scope: [
        'Luxury Showroom & Retail Display Counters',
        'Executive Offices & Conference Cabins',
        'Custom LED-Lit Reception Desks',
        'Backlit Brand Signage & Wall Merchandising',
        'Client Waiting Lounges & Glass Partitions',
        'Strategic Product & Accent Spotlighting',
      ],
      highlights: [
        'Designed to elevate brand credibility and customer experience',
        'Precision glass, metal, and wood joinery built for high footfall',
        'Architectural lighting that makes products and interiors stand out',
      ],
    },
    {
      slug: 'modular-kitchens-dining',
      index: '06',
      title: 'Modular Kitchens & Dining',
      shortTitle: 'Modular Kitchens',
      subtitle: 'Ergonomic culinary layouts, tall units & dining partitions',
      description:
        'Contemporary L-shaped, U-shaped, and open-plan modular kitchens paired with elegant dining backdrops and smart pantry storage.',
      longDescription:
        'A modern kitchen must handle daily Indian cooking effortlessly while remaining an inviting part of your home. We craft modular kitchens with moisture-resistant carcasses, sleek matte or glossy shutters, integrated appliance towers, chimney & hob integration, and coordinated dining wall panelling.',
      image: '/images/pic1 (74).jpeg',
      galleryImages: [
        '/images/pic1 (74).jpeg',
        '/images/pic1 (71).jpeg',
        '/images/pic1 (55).jpeg',
      ],
      scope: [
        'L-Shaped, U-Shaped & Parallel Kitchens',
        'Built-in Oven & Appliance Tall Units',
        'Overhead Loft & Crockery Cabinets',
        'Under-Cabinet Task & Profile Lighting',
        'Dining Room Wall Panelling & Seating',
        'Quartz & Granite Countertop Finishing',
      ],
      highlights: [
        'Ergonomic work-triangle planning for effortless cooking',
        'Easy-to-clean laminates, acrylics, and glass-front display cabinets',
        'Seamless integration with open living and dining areas',
      ],
    },
    {
      slug: 'commercial-salon-retail',
      index: '07',
      title: 'Salon, Spa & Boutique Spaces',
      shortTitle: 'Salon & Spa',
      subtitle: 'Luxury salons, spas, styling stations & wellness lounges',
      description:
        'Bespoke salon and spa interiors featuring illuminated styling mirrors, wash stations, reception counters, and relaxing waiting lounges.',
      longDescription:
        'M . C . INTERIOR crafts inviting salon and spa environments tailored for client comfort and stylist efficiency—complete with custom LED-lit mirror stations, dedicated wash areas, plush waiting seating, and warm architectural lighting.',
      image: '/images/pic1 (126).jpeg',
      galleryImages: [
        '/images/pic1 (126).jpeg',
        '/images/pic1 (125).jpeg',
        '/images/pic1 (128).jpeg',
        '/images/pic1 (129).jpeg',
      ],
      scope: [
        'Custom LED-Lit Reception Counters',
        'Salon Styling Stations & Wash Areas',
        'Illuminated Mirror & Vanity Framing',
        'Waiting Lounge Seating & Partitions',
        'Acoustic & Task Lighting Planning',
      ],
      highlights: [
        'Designed to elevate client comfort and salon ambiance',
        'Moisture-resistant finishes built for daily salon operations',
        'Balanced vanity and ambient lighting for accurate colour rendering',
      ],
    },
  ] as ServiceItem[],

  gallery: [
    // Residential
    {
      id: 'res-1',
      type: 'image',
      src: '/images/pic1 (76).jpeg',
      title: 'Geometric Fluted Wood Bedroom & Linear Ceiling',
      category: 'Residential',
      aspect: 'portrait',
    },
    {
      id: 'res-2',
      type: 'image',
      src: '/images/pic1 (102).jpeg',
      title: 'Luxury Foyer, Designer Main Door & Backlit Display',
      category: 'Residential',
      aspect: 'landscape',
    },
    {
      id: 'res-3',
      type: 'image',
      src: '/images/pic1 (73).jpeg',
      title: 'Warm Walnut Master Bedroom & Integrated Study',
      category: 'Residential',
      aspect: 'landscape',
    },
    {
      id: 'res-4',
      type: 'image',
      src: '/images/pic1 (75).jpeg',
      title: 'Full-Height Modular Wardrobe & TV Console',
      category: 'Residential',
      aspect: 'landscape',
    },
    {
      id: 'res-5',
      type: 'image',
      src: '/images/pic1 (77).jpeg',
      title: 'Backlit Wave Headboard & Floating Bedside Unit',
      category: 'Residential',
      aspect: 'landscape',
    },
    {
      id: 'res-6',
      type: 'image',
      src: '/images/pic1 (130).jpeg',
      title: 'Designer Metallic Column & CNC Ceiling Detail',
      category: 'Residential',
      aspect: 'portrait',
    },
    {
      id: 'res-7',
      type: 'image',
      src: '/images/pic1 (123).jpeg',
      title: 'Illuminated Wall Niches & Textured Wallpaper',
      category: 'Residential',
      aspect: 'portrait',
    },
    {
      id: 'res-8',
      type: 'image',
      src: '/images/pic1 (55).jpeg',
      title: 'Curved Matte White & Stone Bedside Console',
      category: 'Residential',
      aspect: 'landscape',
    },

    // Modular Kitchen
    {
      id: 'kit-1',
      type: 'image',
      src: '/images/pic1 (74).jpeg',
      title: 'Sage Green & Walnut Open Modular Kitchen & Dining',
      category: 'Modular Kitchen',
      aspect: 'landscape',
    },
    {
      id: 'kit-2',
      type: 'image',
      src: '/images/pic1 (71).jpeg',
      title: 'Built-In Appliance Tower & Paneled Dining Wall',
      category: 'Modular Kitchen',
      aspect: 'landscape',
    },

    // Commercial & Salon
    {
      id: 'com-1',
      type: 'image',
      src: '/images/pic1 (126).jpeg',
      title: 'Luxury Salon & Spa Reception with Angular LED Strip',
      category: 'Commercial & Salon',
      aspect: 'landscape',
    },
    {
      id: 'com-2',
      type: 'image',
      src: '/images/pic1 (125).jpeg',
      title: 'Fluted Timber Doors & Illuminated Retail Showcase',
      category: 'Commercial & Salon',
      aspect: 'landscape',
    },
    {
      id: 'com-3',
      type: 'image',
      src: '/images/pic1 (128).jpeg',
      title: 'Modern Reception Lounge & Product Display Wall',
      category: 'Commercial & Salon',
      aspect: 'landscape',
    },
    {
      id: 'com-4',
      type: 'image',
      src: '/images/pic1 (129).jpeg',
      title: 'Backlit Salon Mirrors, Jali Partition & Display',
      category: 'Commercial & Salon',
      aspect: 'landscape',
    },
    {
      id: 'com-5',
      type: 'image',
      src: '/images/pic1 (39).jpeg',
      title: 'Timber-Framed Glass Partition & Studio Cabinetry',
      category: 'Commercial & Salon',
      aspect: 'landscape',
    },
    {
      id: 'com-6',
      type: 'image',
      src: '/images/pic1 (44).jpeg',
      title: 'Custom Retail Shelving & Coffered Salon Lounge',
      category: 'Commercial & Salon',
      aspect: 'landscape',
    },
    {
      id: 'com-7',
      type: 'image',
      src: '/images/pic1 (100).jpeg',
      title: 'Jewellery Showroom Display Counters & CNC Ceiling',
      category: 'Commercial & Salon',
      aspect: 'portrait',
    },
    {
      id: 'com-8',
      type: 'image',
      src: '/images/pic1 (105).jpeg',
      title: 'Showroom Glass Showcase & Wall Niches',
      category: 'Commercial & Salon',
      aspect: 'portrait',
    },
    {
      id: 'com-9',
      type: 'image',
      src: '/images/pic1 (110).jpeg',
      title: 'Showroom Lounge Seating & Feature Partition',
      category: 'Commercial & Salon',
      aspect: 'portrait',
    },
    {
      id: 'com-10',
      type: 'image',
      src: '/images/pic1 (95).jpeg',
      title: 'Large-Format Commercial Retail Storefront',
      category: 'Commercial & Salon',
      aspect: 'landscape',
    },

    // False Ceiling & Lighting
    {
      id: 'ceil-1',
      type: 'image',
      src: '/images/pic1 (42).jpeg',
      title: 'Geometric Timber Coffered Ceiling & Arched Mirrors',
      category: 'False Ceiling & Lighting',
      aspect: 'landscape',
    },
    {
      id: 'ceil-2',
      type: 'image',
      src: '/images/pic1 (41).jpeg',
      title: 'Triangular Backlit Coffered Ceiling & Styling Bay',
      category: 'False Ceiling & Lighting',
      aspect: 'landscape',
    },
    {
      id: 'ceil-3',
      type: 'image',
      src: '/images/pic1 (97).jpeg',
      title: 'Commercial Atrium with Backlit Jali Pillars',
      category: 'False Ceiling & Lighting',
      aspect: 'portrait',
    },

    // Exterior & Facade
    {
      id: 'ext-1',
      type: 'image',
      src: '/images/pic1 (52).jpeg',
      title: 'Modern ACP & Glass Commercial Building Elevation',
      category: 'Exterior & Facade',
      aspect: 'portrait',
    },
    {
      id: 'ext-2',
      type: 'image',
      src: '/images/pic1 (37).jpeg',
      title: 'Terracotta-Toned Architectural Facade Cladding',
      category: 'Exterior & Facade',
      aspect: 'landscape',
    },
    {
      id: 'ext-3',
      type: 'image',
      src: '/images/pic1 (33).jpeg',
      title: 'Outdoor Pergola, Louvers & Vertical Garden Wall',
      category: 'Exterior & Facade',
      aspect: 'landscape',
    },

    // Videos
    {
      id: 'vid-1',
      type: 'video',
      src: '/videos/videos1 (1).mp4',
      poster: '/images/pic1 (126).jpeg',
      title: 'Complete Interior Walkthrough — Showcase I',
      category: 'Videos',
      aspect: 'landscape',
    },
    {
      id: 'vid-2',
      type: 'video',
      src: '/videos/videos1 (2).mp4',
      poster: '/images/pic1 (42).jpeg',
      title: 'Commercial & Lighting Execution — Showcase II',
      category: 'Videos',
      aspect: 'landscape',
    },
    {
      id: 'vid-3',
      type: 'video',
      src: '/videos/videos1 (3).mp4',
      poster: '/images/pic1 (102).jpeg',
      title: 'Detail & Craftsmanship Tour — Showcase III',
      category: 'Videos',
      aspect: 'landscape',
    },
    {
      id: 'vid-4',
      type: 'video',
      src: '/videos/videos1 (4).mp4',
      poster: '/images/pic1 (74).jpeg',
      title: 'Finished Space Reveal — Showcase IV',
      category: 'Videos',
      aspect: 'landscape',
    },
    {
      id: 'vid-5',
      type: 'video',
      src: '/videos/videos1 (5).mp4',
      poster: '/images/pic1 (66).jpeg',
      title: 'Interior Design Walkthrough — Showcase V',
      category: 'Videos',
      aspect: 'landscape',
    },
    {
      id: 'vid-6',
      type: 'video',
      src: '/videos/videos1 (6).mp4',
      poster: '/images/pic1 (70).jpeg',
      title: 'Bespoke Woodwork & Lighting — Showcase VI',
      category: 'Videos',
      aspect: 'landscape',
    },
    {
      id: 'vid-7',
      type: 'video',
      src: '/videos/videos1 (7).mp4',
      poster: '/images/pic1 (73).jpeg',
      title: 'Residential & Ceiling Tour — Showcase VII',
      category: 'Videos',
      aspect: 'landscape',
    },
    {
      id: 'vid-8',
      type: 'video',
      src: '/videos/videos1 (8).mp4',
      poster: '/images/pic1 (76).jpeg',
      title: 'Full Turnkey Project Tour — Showcase VIII',
      category: 'Videos',
      aspect: 'landscape',
    },
    {
      id: 'vid-9',
      type: 'video',
      src: '/videos/videos1 (9).mp4',
      poster: '/images/pic1 (29).jpeg',
      title: 'Executed Space Highlights — Showcase IX',
      category: 'Videos',
      aspect: 'landscape',
    },
    // All remaining unique client project photos
    ...[
      1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
      21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 34, 35, 36, 38, 40, 43,
      45, 46, 47, 48, 49, 50, 51, 53, 54, 56, 57, 58, 59, 60, 61, 62, 63, 64,
      65, 66, 67, 68, 69, 70, 72, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88,
      89, 90, 91, 92, 93, 94, 96, 98, 99, 101, 107, 109, 111, 113, 116, 119,
      121, 124, 127, 132,
    ].map((num) => ({
      id: `arch-${num}`,
      type: 'image' as const,
      src: `/images/pic1 (${num}).jpeg`,
      title: `M.C. Interior Executed Project #${num}`,
      category: 'Project Showcase' as const,
      aspect: 'landscape' as const,
    })),
  ] as GalleryMediaItem[],
};
