export interface Product {
  id: string
  name: string
  category: string
  factory: 'beauvais' | 'malgrat'
  description: string
  features: string[]
  specifications: { label: string; value: string }[]
  moq: string
  customization: string[]
  certifications: string[]
  image: string
}

export interface Factory {
  id: 'beauvais' | 'malgrat'
  name: string
  location: string
  founded: number
  description: string
  certifications: string[]
  specialties: string[]
  statistics: { label: string; value: string }[]
}

export const factories: Factory[] = [
  {
    id: 'beauvais',
    name: 'Beauvais Headquarters Factory',
    location: 'Beauvais, France',
    founded: 1932,
    description: 'The historic birthplace of Spontex, where the cellulose sponge was invented. For over 90 years, this flagship facility combines traditional French craftsmanship with cutting-edge manufacturing technology, serving as the global hub for product innovation and quality control.',
    certifications: ['ISO 9001', 'ISO 14001', 'BS OHSAS 18001'],
    specialties: ['Premium Cellulose Sponges', 'Innovation R&D Center', 'Private Label Customization'],
    statistics: [
      { label: 'Annual Production', value: '65+ million units' },
      { label: 'Factory Size', value: '32,000 m²' },
      { label: 'Employees', value: '280+ specialists' },
      { label: 'Countries Served', value: '80+' }
    ]
  },
  {
    id: 'malgrat',
    name: 'Malgrat Production Center',
    location: 'Malgrat de Mar, Spain',
    founded: 1960,
    description: 'Our state-of-the-art Mediterranean facility specializing in high-volume industrial production. Featuring advanced automation and serving as the strategic hub for the Southern European and global export markets.',
    certifications: ['ISO 9001', 'ISO 14001', 'SEDEX Ethical'],
    specialties: ['Industrial Bulk Production', 'Professional Cleaning Lines', 'Roll & Block Manufacturing'],
    statistics: [
      { label: 'Annual Production', value: '95+ million units' },
      { label: 'Factory Size', value: '42,000 m²' },
      { label: 'Employees', value: '340+ specialists' },
      { label: 'Automation Rate', value: '75%+' }
    ]
  }
]

export const products: Product[] = [
  {
    id: 'classic-cellulose',
    name: 'Classic Cellulose Sponge',
    category: 'Household Sponges',
    factory: 'beauvais',
    description: 'Our flagship product made from 100% natural cellulose fibers. Exceptional absorbency and durability for everyday cleaning tasks.',
    features: ['100% natural cellulose', 'High absorbency (up to 15x weight)', 'Long-lasting durability', 'Biodegradable', 'Non-scratch surface'],
    specifications: [
      { label: 'Dimensions', value: '11 x 7 x 3 cm' },
      { label: 'Weight', value: '12g dry' },
      { label: 'Absorption Capacity', value: '180g water' },
      { label: 'Lifespan', value: '4-6 weeks' },
      { label: 'Material', value: 'Wood pulp cellulose' }
    ],
    moq: '5,000 units',
    customization: ['Private labeling', 'Custom shapes', 'Color variations', 'Packaging design'],
    certifications: ['ISO 9001', 'ISO 14001', 'OEKO-TEX Standard 100'],
    image: '/images/products/classic-cellulose.jpg'
  },
  {
    id: 'scrubber-duo',
    name: 'Scrubber Duo Sponge',
    category: 'Kitchen Sponges',
    factory: 'beauvais',
    description: 'Dual-action sponge combining soft cellulose with durable scrubber layer. Perfect for tough kitchen cleaning without scratching surfaces.',
    features: ['Dual-layer design', 'Non-scratch scrubber', 'Ergonomic shape', 'Antibacterial treatment available', 'Color-coded options'],
    specifications: [
      { label: 'Dimensions', value: '12 x 8 x 4 cm' },
      { label: 'Weight', value: '18g dry' },
      { label: 'Scrubber Material', value: 'Polyester fiber' },
      { label: 'Colors', value: 'Blue, Green, Yellow, Red' }
    ],
    moq: '3,000 units',
    customization: ['Private labeling', 'Color selection', 'Custom packaging', 'Antibacterial upgrade'],
    certifications: ['ISO 9001', 'ISO 14001', 'Food Contact Safe'],
    image: '/images/products/scrubber-duo.jpg'
  },
  {
    id: 'heavy-duty',
    name: 'Heavy-Duty Industrial Sponge',
    category: 'Industrial Sponges',
    factory: 'malgrat',
    description: 'Extra-dense cellulose sponge designed for industrial and professional cleaning applications. Maximum durability for high-usage environments.',
    features: ['Extra-dense formula', 'Industrial-grade durability', 'Large surface area', 'Chemical resistant', 'Reinforced structure'],
    specifications: [
      { label: 'Dimensions', value: '20 x 14 x 5 cm' },
      { label: 'Weight', value: '45g dry' },
      { label: 'Density', value: '45 kg/m³' },
      { label: 'Temperature Range', value: '-10°C to 90°C' }
    ],
    moq: '2,000 units',
    customization: ['Custom sizes', 'Bulk packaging', 'Logo imprinting', 'Density adjustment'],
    certifications: ['ISO 9001', 'ISO 14001', 'REACH Compliant'],
    image: '/images/products/heavy-duty.jpg'
  },
  {
    id: 'bath-sponge',
    name: 'Luxury Bath Sponge',
    category: 'Personal Care',
    factory: 'beauvais',
    description: 'Premium ultra-soft cellulose sponge for personal care and beauty applications. Gentle exfoliation with luxurious softness.',
    features: ['Ultra-soft texture', 'Gentle exfoliation', 'Hypoallergenic', 'Quick-drying', 'Spa-quality feel'],
    specifications: [
      { label: 'Dimensions', value: '15 x 10 x 4 cm' },
      { label: 'Weight', value: '15g dry' },
      { label: 'Softness Rating', value: '95/100' },
      { label: 'Shape', value: 'Ergonomic oval' }
    ],
    moq: '4,000 units',
    customization: ['Custom shapes', 'Gift packaging', 'Scent infusion', 'Color options'],
    certifications: ['ISO 9001', 'ISO 14001', 'Cosmetics GMP'],
    image: '/images/products/bath-sponge.jpg'
  },
  {
    id: 'compostable-wipe',
    name: 'Compostable Cleaning Wipe',
    category: 'Eco-Friendly Line',
    factory: 'malgrat',
    description: '100% compostable cellulose wipes for sustainable cleaning. Zero plastic, fully biodegradable, and home compostable.',
    features: ['100% compostable', 'Zero plastic content', 'Home compostable (180 days)', 'Plastic-free packaging', 'Renewable materials'],
    specifications: [
      { label: 'Sheet Size', value: '20 x 25 cm' },
      { label: 'Roll Count', value: '50, 80, or 100 sheets' },
      { label: 'Material', value: '100% cellulose fiber' },
      { label: 'Compost Time', value: '180 days home compost' }
    ],
    moq: '10,000 rolls',
    customization: ['Custom sheet count', 'Printed designs', 'Bulk packaging', 'Private label'],
    certifications: ['ISO 9001', 'ISO 14001', 'OK Compost', 'FSC Certified'],
    image: '/images/products/compostable-wipe.jpg'
  },
  {
    id: 'car-wash',
    name: 'Professional Car Wash Sponge',
    category: 'Automotive',
    factory: 'malgrat',
    description: 'Large-format professional sponge designed for automotive detailing. Non-abrasive with excellent foam retention for showroom results.',
    features: ['Extra-large size', 'Non-abrasive formula', 'Excellent foam retention', 'Easy grip shape', 'Scratch-free guarantee'],
    specifications: [
      { label: 'Dimensions', value: '22 x 11 x 8 cm' },
      { label: 'Weight', value: '55g dry' },
      { label: 'Foam Retention', value: '300% volume' },
      { label: 'Shape', value: 'Ergonomic grip' }
    ],
    moq: '3,000 units',
    customization: ['Logo embossing', 'Color options', 'Custom packaging', 'Bulk quantities'],
    certifications: ['ISO 9001', 'ISO 14001'],
    image: '/images/products/car-wash.jpg'
  }
]

export const categories = [
  { id: 'household', name: 'Household Sponges', count: 12, icon: 'home' },
  { id: 'kitchen', name: 'Kitchen Cleaning', count: 8, icon: 'utensils' },
  { id: 'industrial', name: 'Industrial Grade', count: 6, icon: 'factory' },
  { id: 'personal', name: 'Personal Care', count: 5, icon: 'heart' },
  { id: 'eco', name: 'Eco-Friendly Line', count: 4, icon: 'leaf' },
  { id: 'automotive', name: 'Automotive', count: 3, icon: 'car' }
]

export const certifications = [
  { name: 'ISO 9001', description: 'Quality Management System', fullName: 'International Organization for Standardization' },
  { name: 'ISO 14001', description: 'Environmental Management System', fullName: 'Environmental Management Standard' },
  { name: 'OEKO-TEX Standard 100', description: 'Textile Safety Certification', fullName: 'Confidence in Textiles' },
  { name: 'OK Compost', description: 'Compostability Certification', fullName: 'Industrial & Home Compost Certified' },
  { name: 'FSC', description: 'Forest Stewardship Council', fullName: 'Responsible Forest Management' },
  { name: 'REACH', description: 'EU Chemical Regulation', fullName: 'Registration, Evaluation, Authorization of Chemicals' }
]

export const getProductsByFactory = (factoryId: 'beauvais' | 'malgrat') => {
  return products.filter(p => p.factory === factoryId)
}

export const getProductById = (id: string) => {
  return products.find(p => p.id === id)
}

export const getFactoryById = (id: 'beauvais' | 'malgrat') => {
  return factories.find(f => f.id === id)
}
