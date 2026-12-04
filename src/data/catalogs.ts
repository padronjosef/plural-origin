import type { IconName } from './icons';
import { brandList, type Brand } from './brands';

export type Lang = 'es' | 'en';
type Localized<T> = Record<Lang, T>;
type Line = [string, string];

export interface Catalog {
  id: string;
  icon: IconName;
  slug: Localized<string>;
  title: Localized<string>;
  intro: Localized<string>;
  lines: Localized<Line[]>;
  brands: Brand[];
  referenceBrands?: Brand[];
}

// Assortment examples, with only the brands already documented by Plural Origin.
export const catalogs: Catalog[] = [
  {
    id: 'cocina', icon: 'cooking',
    slug: { es: 'hogar-y-cocina', en: 'home-and-kitchen' },
    title: { es: 'Hogar y cocina', en: 'Home & Kitchen' },
    intro: { es: 'Ollas y sartenes, accesorios de cocina, utensilios, pequeños electrodomésticos y artículos prácticos para el hogar y el día a día.', en: 'Cookware, kitchen accessories, utensils, small appliances, household essentials, and practical products for everyday living.' },
    lines: {
      es: [['Cocción y horno', 'Refractarios y fuentes de Pyrex.'], ['Preparación', 'Pequeños electrodomésticos de KitchenAid y utensilios de OXO.'], ['Conservación', 'Recipientes de Tupperware para guardar y llevar alimentos.']],
      en: [['Cooking & baking', 'Pyrex bakeware and oven dishes.'], ['Food preparation', 'KitchenAid small appliances and OXO kitchen utensils.'], ['Food storage', 'Tupperware containers for food storage and meals to go.']]
    },
    brands: brandList('KitchenAid', 'OXO', 'Pyrex', 'Tupperware'),
    referenceBrands: brandList('Cuisinart', 'Black+Decker')
  },
  {
    id: 'herramientas', icon: 'wrench',
    slug: { es: 'herramientas-y-ferreteria', en: 'tools-and-hardware' },
    title: { es: 'Herramientas y ferretería', en: 'Tools & Hardware' },
    intro: { es: 'Herramientas manuales y eléctricas, accesorios de construcción, artículos de ferretería y equipos para proyectos profesionales y mejoras del hogar.', en: 'Hand tools, power tools, construction accessories, hardware, and equipment for professional and home improvement projects.' },
    lines: {
      es: [['Herramientas manuales', 'Herramientas de mano y medición de Stanley.'], ['Herramientas eléctricas', 'Opciones de DeWalt y Black+Decker para el taller y el hogar.'], ['Ferretería', 'Accesorios y equipos para construcción y mantenimiento.']],
      en: [['Hand tools', 'Stanley hand tools and measuring equipment.'], ['Power tools', 'DeWalt and Black+Decker options for the workshop and home.'], ['Hardware', 'Accessories and equipment for construction and maintenance.']]
    },
    brands: brandList('DeWalt', 'Stanley', 'Black+Decker'),
    referenceBrands: brandList('Bosch', 'Makita', 'Klein Tools')
  },
  {
    id: 'electronica', icon: 'headphones',
    slug: { es: 'electronica-y-tecnologia', en: 'electronics-and-technology' },
    title: { es: 'Electrónica y tecnología', en: 'Electronics & Technology' },
    intro: { es: 'Audífonos, altavoces, accesorios de carga y para móviles, periféricos de computadora y electrónica de consumo.', en: 'Headphones, speakers, charging accessories, mobile accessories, computer peripherals, and consumer electronics.' },
    lines: {
      es: [['Audio', 'Audífonos y altavoces.'], ['Móviles y carga', 'Accesorios para teléfonos y dispositivos de carga.'], ['Computación', 'Periféricos y electrónica de consumo.']],
      en: [['Audio', 'Headphones and speakers.'], ['Mobile & charging', 'Phone accessories and charging equipment.'], ['Computing', 'Computer peripherals and consumer electronics.']]
    },
    brands: [],
    referenceBrands: brandList('Sony', 'Logitech', 'Samsung', 'Belkin', 'TP-Link', 'SanDisk')
  },
  {
    id: 'fragancias', icon: 'perfume',
    slug: { es: 'fragancias-y-cuidado-personal', en: 'fragrances-and-personal-care' },
    title: { es: 'Fragancias y cuidado personal', en: 'Fragrances & Personal Care' },
    intro: { es: 'Perfumes, colonias, colecciones de fragancias, accesorios de belleza y productos de cuidado personal.', en: 'Perfumes, colognes, fragrance collections, beauty accessories, and personal care products.' },
    lines: {
      es: [['Perfumería de diseñador', 'Fragancias de Chanel, Dior y Carolina Herrera.'], ['Fragancias de uso diario', 'Líneas de Calvin Klein, Hugo Boss y Lacoste.'], ['Belleza y cuidado', 'Accesorios de belleza y artículos de cuidado personal.']],
      en: [['Designer fragrances', 'Fragrances from Chanel, Dior and Carolina Herrera.'], ['Everyday fragrances', 'Lines from Calvin Klein, Hugo Boss and Lacoste.'], ['Beauty & care', 'Beauty accessories and personal care products.']]
    },
    brands: brandList('Calvin Klein', 'Carolina Herrera', 'Chanel', 'Dior', 'Hugo Boss', 'Lacoste')
  },
  {
    id: 'bebe', icon: 'stroller',
    slug: { es: 'bebe-y-crianza', en: 'baby-and-nursery' },
    title: { es: 'Bebé y crianza', en: 'Baby & Nursery' },
    intro: { es: 'Coches de paseo, sillas de auto, accesorios para el cuarto del bebé, artículos de alimentación y básicos para bebés y sus familias.', en: 'Strollers, car seats, nursery accessories, feeding products, and everyday essentials for babies and families.' },
    lines: {
      es: [['Pañales e higiene', 'Pañales y toallitas de Pampers y Huggies.'], ['Paseo y alimentación', 'Coches y sillas de auto de Graco y Chicco, y biberones de Philips Avent.'], ['Primeros juegos', 'Juguetes de estimulación de Fisher-Price.']],
      en: [['Diapers & care', 'Pampers and Huggies diapers and wipes.'], ['Travel & feeding', 'Graco and Chicco strollers and car seats, and Philips Avent bottles.'], ['Early play', 'Developmental toys from Fisher-Price.']]
    },
    brands: brandList('Chicco', 'Fisher-Price', 'Graco', 'Huggies', 'Pampers', 'Philips Avent')
  },
  {
    id: 'juegos', icon: 'dice',
    slug: { es: 'juguetes-juegos-y-coleccionables', en: 'toys-games-and-collectibles' },
    title: { es: 'Juguetes, juegos y coleccionables', en: 'Toys, Games & Collectibles' },
    intro: { es: 'Juguetes educativos, juegos de mesa, figuras de acción, artículos de colección, vehículos de juguete y entretenimiento para distintas edades.', en: 'Educational toys, board games, action figures, collectible items, toy vehicles, and entertainment products for different ages.' },
    lines: {
      es: [['Juegos de mesa', 'Monopoly de Hasbro, UNO de Mattel y rompecabezas de Ravensburger.'], ['Figuras y muñecas', 'Barbie, Funko, Bandai y Pokémon por serie.'], ['Vehículos y construcción', 'Vehículos Hot Wheels y sets de construcción LEGO.']],
      en: [['Tabletop games', 'Hasbro’s Monopoly, Mattel’s UNO and Ravensburger puzzles.'], ['Figures & dolls', 'Barbie, Funko, Bandai and Pokémon by series.'], ['Vehicles & building', 'Hot Wheels vehicles and LEGO building sets.']]
    },
    brands: brandList('Hasbro', 'Mattel', 'Monopoly', 'Ravensburger', 'UNO', 'Bandai', 'Barbie', 'Funko', 'Hot Wheels', 'LEGO', 'Pokémon')
  },
  {
    id: 'mascotas', icon: 'paw',
    slug: { es: 'articulos-para-mascotas', en: 'pet-supplies' },
    title: { es: 'Artículos para mascotas', en: 'Pet Supplies' },
    intro: { es: 'Accesorios, juguetes, productos de alimentación, artículos de aseo y básicos diarios para mascotas.', en: 'Pet accessories, toys, feeding products, grooming supplies, and everyday essentials for pets.' },
    lines: {
      es: [['Accesorios y juego', 'Juguetes y accesorios para mascotas.'], ['Alimentación', 'Comederos y artículos para las comidas.'], ['Aseo', 'Artículos de cuidado e higiene diaria.']],
      en: [['Accessories & play', 'Pet toys and accessories.'], ['Feeding', 'Bowls and mealtime products.'], ['Grooming', 'Supplies for everyday grooming and care.']]
    },
    brands: [],
    referenceBrands: brandList('KONG', 'PetSafe', 'FURminator', 'Petmate', 'West Paw', 'Nylabone')
  },
  {
    id: 'deportes', icon: 'tent',
    slug: { es: 'deportes-y-aire-libre', en: 'sports-and-outdoors' },
    title: { es: 'Deportes y aire libre', en: 'Sports & Outdoors' },
    intro: { es: 'Equipo de camping, accesorios para actividades al aire libre, artículos de entrenamiento, equipo recreativo y básicos de viaje.', en: 'Camping equipment, outdoor accessories, fitness products, recreational equipment, and travel essentials.' },
    lines: {
      es: [['Camping', 'Equipo y accesorios para actividades al aire libre.'], ['Entrenamiento', 'Artículos de ejercicio y recreación.'], ['Viajes', 'Accesorios y básicos para viajar.']],
      en: [['Camping', 'Camping gear and outdoor accessories.'], ['Fitness', 'Exercise products and recreational equipment.'], ['Travel', 'Travel accessories and essentials.']]
    },
    brands: [],
    referenceBrands: brandList('Coleman', 'Wilson', 'CamelBak', 'MSR', 'Therm-a-Rest', 'SealLine')
  },
  {
    id: 'jardin', icon: 'sprout',
    slug: { es: 'cesped-y-jardin', en: 'lawn-and-garden' },
    title: { es: 'Césped y jardín', en: 'Lawn & Garden' },
    intro: { es: 'Herramientas de jardinería, macetas, accesorios de riego y equipos para el cuidado del jardín y otros espacios exteriores.', en: 'Gardening tools, planters, watering accessories, outdoor maintenance products, and garden equipment.' },
    lines: {
      es: [['Cultivo', 'Macetas y accesorios para plantas.'], ['Riego', 'Accesorios para el riego del jardín.'], ['Mantenimiento', 'Herramientas y equipos de jardinería.']],
      en: [['Planting', 'Planters and growing accessories.'], ['Watering', 'Watering accessories for the garden.'], ['Maintenance', 'Gardening tools and outdoor equipment.']]
    },
    brands: [],
    referenceBrands: brandList('Fiskars', 'GARDENA', 'Black+Decker', 'DeWalt', 'Bosch', 'Makita')
  },
  {
    id: 'iluminacion', icon: 'bulb',
    slug: { es: 'electricidad-e-iluminacion', en: 'electrical-and-lighting' },
    title: { es: 'Electricidad e iluminación', en: 'Electrical & Lighting' },
    intro: { es: 'Soluciones de iluminación, productos LED, accesorios eléctricos, cables de extensión y suministros relacionados.', en: 'Lighting solutions, LED products, electrical accessories, extension cords, and related supplies.' },
    lines: {
      es: [['Iluminación', 'Lámparas y productos LED.'], ['Conexión', 'Cables de extensión y accesorios eléctricos.'], ['Suministros', 'Complementos para instalaciones de iluminación.']],
      en: [['Lighting', 'Lamps and LED products.'], ['Connections', 'Extension cords and electrical accessories.'], ['Supplies', 'Related products for lighting installations.']]
    },
    brands: [],
    referenceBrands: brandList('Philips', 'Legrand', 'Leviton', 'Eaton', 'Klein Tools', 'DeWalt')
  },
  {
    id: 'organizacion', icon: 'storage',
    slug: { es: 'almacenamiento-y-organizacion', en: 'storage-and-organization' },
    title: { es: 'Almacenamiento y organización', en: 'Storage & Organization' },
    intro: { es: 'Contenedores, estanterías, organizadores y artículos prácticos para espacios residenciales y comerciales.', en: 'Storage containers, shelving solutions, home organizers, and practical products for residential and commercial spaces.' },
    lines: {
      es: [['Contenedores', 'Cajas y recipientes de almacenamiento.'], ['Estanterías', 'Soluciones para espacios comerciales y del hogar.'], ['Organización', 'Organizadores para productos y artículos cotidianos.']],
      en: [['Containers', 'Storage boxes and containers.'], ['Shelving', 'Shelving for residential and commercial spaces.'], ['Organization', 'Organizers for products and everyday essentials.']]
    },
    brands: [],
    referenceBrands: brandList('OXO', 'Tupperware', 'IRIS USA', 'Stanley', 'Joseph Joseph', 'DeWalt')
  }
];

export const featuredBrands = catalogs.flatMap(catalog => catalog.brands.slice(0, 2));
export const contactUrl = '/#contact';
export const catalogUrl = (catalog: Catalog) => '/catalogs/' + catalog.slug.en + '/';
