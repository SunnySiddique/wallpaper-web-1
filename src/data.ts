import { Project, Swatch, ProcessStep, StatItem, Testimonial } from './types';

export const HERO_IMAGE_PATH = '/src/assets/images/hero_interior_1780158825640.png';

export const STATS_DATA: StatItem[] = [
  {
    id: 'projects',
    value: '500+',
    label: 'Projects Completed',
    iconName: 'Home'
  },
  {
    id: 'clients',
    value: '200+',
    label: 'Happy Clients',
    iconName: 'Users'
  },
  {
    id: 'designs',
    value: '1000+',
    label: 'Unique Designs',
    iconName: 'Sparkles'
  },
  {
    id: 'experience',
    value: '10+',
    label: 'Years Experience',
    iconName: 'Award'
  }
];

export const SERVICE_CARDS = [
  {
    id: 'home',
    title: 'Home Interiors',
    description: 'Personalized Designs',
    imageUrl: '/src/assets/images/service_home_1780158907473.png',
    iconName: 'Home'
  },
  {
    id: 'hotel',
    title: 'Hotels & Hospitality',
    description: 'Luxury Wall Experiences',
    imageUrl: '/src/assets/images/service_hotel_1780158930973.png',
    iconName: 'Building'
  },
  {
    id: 'commercial',
    title: 'Commercial Spaces',
    description: 'Functional & Stylish',
    imageUrl: '/src/assets/images/service_office_1780158951524.png',
    iconName: 'Briefcase'
  }
];

export const SERVICE_FEATURES = [
  {
    id: 'custom',
    title: 'Custom Wallpaper Designs',
    description: 'Tailored patterns made for you.',
    iconName: 'Palette'
  },
  {
    id: 'visuals',
    title: '3D Visual Concepts',
    description: "See your space before it's built.",
    iconName: 'Eye'
  },
  {
    id: 'premium',
    title: 'Premium Quality Materials',
    description: 'Durable, eco-friendly finishes.',
    iconName: 'Gem'
  },
  {
    id: 'installation',
    title: 'Professional Installation',
    description: 'Seamless setup, every time.',
    iconName: 'CheckCircle'
  }
];

export const PROJECTS_DATA: Project[] = [
  {
    id: 'proj1',
    title: 'Modern Elegance',
    location: 'Mumbai, India',
    category: 'residential',
    // Elegant wooden-gold panel living room with dark cabinetry and warm backlights
    imageUrl: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&h=1600&q=80'
  },
  {
    id: 'proj2',
    title: 'Luxury Bedroom',
    location: 'Pune, India',
    category: 'residential',
    // Elegant bedroom with beige wallpaper and soft downlights
    imageUrl: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&h=800&q=80'
  },
  {
    id: 'proj3',
    title: 'Boutique Restaurant',
    location: 'Goa, India',
    category: 'hospitality',
    // Moody cozy upscale dim lighting restaurant interior
    imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&h=800&q=80'
  },
  {
    id: 'proj4',
    title: 'Corporate Office',
    location: 'Bangalore, India',
    category: 'commercial',
    // Upscale office lounge lobby with rich beige wall lighting and organic furniture
    imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&h=1600&q=80'
  }
];

export const SWATCHES_DATA: Swatch[] = [
  {
    id: 'swatch1',
    name: 'Imperial Pearl Damask',
    category: 'Beige & Gold',
    // Tactile beige raw silk wallpaper pattern with rich, intricate floral embroidery
    imageUrl: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=120&h=120&q=80',
    patternUrl: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
    description: 'A classic ornamental damask woven from fine champagne silk threads and glowing gold leaf details. Creates an atmosphere of grand, regal comfort.',
    style: 'Classic Baroque',
    accentColor: '#D4AF37',
    vibe: 'Timeless luxury & soft warmth',
    keyFeatures: ['Silk thread texture', 'Intricate 3D relief printing', 'Subtle gold leaf reflection', 'Eco-friendly non-woven base']
  },
  {
    id: 'swatch2',
    name: 'Botanica Noir Forest',
    category: 'Emerald & Ochre',
    // Rich dark botanical pattern with line drawings of tropical plants and monsters
    imageUrl: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=120&h=120&q=80',
    patternUrl: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=1200&q=80',
    description: 'A striking collection of oversized tropical split-leaf philodendrons on an inky forest-green canvas, embellished with thin gold line illustrations.',
    style: 'Modern Biophilic',
    accentColor: '#1A4329',
    vibe: 'Dramatic, organic & immersive',
    keyFeatures: ['Washable matte finish', 'Stain-resistant fiber protection', 'Subtle gold highlights', 'Zero-VOC soy based inks']
  },
  {
    id: 'swatch3',
    name: 'Raw Silk Chevron',
    category: 'Neutral Linen',
    // Fine textured raw linen weave canvas
    imageUrl: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=120&h=120&q=80',
    patternUrl: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=1200&q=80',
    description: 'An elegant minimal weave with soft, tactile chevron fibers. Perfect for establishing architectural depth and peaceful understatement.',
    style: 'Minimal Organic',
    accentColor: '#CBB29D',
    vibe: 'Zen, architectural & serene texturing',
    keyFeatures: ['Tactile raw linen fiberfeel', 'Acoustic dampening weave', 'Seamless joints', 'Breathable natural canvas']
  },
  {
    id: 'swatch4',
    name: 'Chambery Art Deco Grid',
    category: 'Slate & Brass',
    // Metallic geometric lines on a dark blue/grey wallpaper background
    imageUrl: 'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=120&h=120&q=80',
    patternUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    description: 'A rhythmic intersection of pure brass arches and diamond frames overlapping on a sophisticated textured charcoal-slate backing.',
    style: 'Contemporary Gatsby',
    accentColor: '#2B2B2A',
    vibe: 'Bold, structured & contemporary chic',
    keyFeatures: ['Embossed metallic ink', 'Heavyweight paper backing', 'Scratch-resistant finish', 'Precision matched bounds']
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: 'step1',
    number: '01',
    title: 'Consultation',
    description: 'We understand your needs and vision.',
    iconName: 'MessageSquare'
  },
  {
    id: 'step2',
    number: '02',
    title: 'Design Concept',
    description: 'We create creative wall designs.',
    iconName: 'Palette'
  },
  {
    id: 'step3',
    number: '03',
    title: 'Material Selection',
    description: 'Choose the perfect texture & finish.',
    iconName: 'Layers'
  },
  {
    id: 'step4',
    number: '04',
    title: 'Installation',
    description: 'Expert installation for a flawless look.',
    iconName: 'Wrench'
  },
  {
    id: 'step5',
    number: '05',
    title: 'Final Reveal',
    description: 'Your space, beautifully transformed.',
    iconName: 'Sparkles'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote: 'Wallspaces completely transformed our hotel lobby. The design, quality, and service were beyond our expectations!',
    author: 'Rohit Malhotra',
    title: 'General Manager, The Leela Palace',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80'
  },
  {
    id: 't2',
    quote: 'The interactive wallpaper rendering matched the reality pixel-for-pixel. Our residential lounge has become a modern design masterpiece.',
    author: 'Aria Sen',
    title: 'Lead Architect, Atelier A',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80'
  },
  {
    id: 't3',
    quote: 'Professionalism at its finest. From initial concept consultations to flawless final installation, they are simply unmatched.',
    author: 'Devendra Varma',
    title: 'Managing Director, Varma Hospitality',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80'
  }
];

export const PARTNER_LOGOS = [
  { name: 'TAJ HOTELS', subText: 'HOTELS & RESORTS' },
  { name: 'THE LEELA', subText: 'PALACES HOTELS RESORTS' },
  { name: 'ITC HOTELS', subText: 'RESPONSIBLE LUXURY' },
  { name: 'HYATT', subText: 'HOTELS & LUXURY' },
  { name: 'RADISSON', subText: 'HOTELS' }
];
