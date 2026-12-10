import { Product, SizeMeasurement } from '../types';

export const CATEGORIES = [
  'Todos',
  'Fiesta y gala',
  'Accesorios & carteras',
  'Vestidos cortos',
  'Curvy (talla plus)',
  'Vestidos de verano',
  'Colección invierno',
  'Conjuntos',
  'Vestidos importados',
  'Enterizos',
  'Vestidos formales',
];

export const PRODUCTS: Product[] = [

  {
    id: 'ainara-fiesta',
    name: 'Ainara',
    price: 275.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    image: '/gallery/ainara-fiesta1.webp',
    images: [
      '/gallery/ainara-fiesta1.webp',
      '/gallery/ainara-fiesta3.webp'
    ],
    altText: 'Vestido Ainara en tela scuba con brillos y glitter',
    description: 'Elegante vestido confeccionado en tela satin combinada con brillos y glitter. Diseñado con corset en la parte posterior para un ajuste estilizado.',
    availableSizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: AINARA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'cayetana-fiesta',
    name: 'Cayetana',
    price: 265.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    image: '/gallery/cayetana-fiesta1.webp',
    images: [
      '/gallery/cayetana-fiesta1.webp',
      '/gallery/cayetana-fiesta2.webp'
    ],
    altText: 'Vestido Cayetana en tela satín',
    description: 'Elegante vestido confeccionado en tela satín. Modelo sin corset, con cierre en la parte posterior.',
    availableSizes: ['S', 'M'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: CAYETANA-FIESTA',
    isFeatured: false,
  },
  {
    id: 'chanis-fiesta',
    name: 'Chanis',
    price: 285.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Fiesta & Gala',
    image: '/gallery/chanis-fiesta1.webp',
    images: [
      '/gallery/chanis-fiesta1.webp',
      '/gallery/chanis-fiesta2.webp'
    ],
    altText: 'Vestido Chanis en scuba brillos con corset posterior',
    description: 'Elegante vestido confeccionado en tela scuba con brillos, diseñado con detalle de corset en la parte posterior para un ajuste perfecto.',
    availableSizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: CHANIS-FIESTA',
    isFeatured: true,
  },
  {
    id: 'delfina-curvy-invierno',
    name: 'Delfina (Curvy)',
    price: 185.00,
    currency: 'PEN',
    category: 'Invierno',
    tag: 'Colección Invierno',
    image: '/gallery/delfina-invierno1.webp',
    images: [
      '/gallery/delfina-invierno1.webp',
      '/gallery/delfina-invierno2.webp'
    ],
    altText: 'Abrigo Delfina Curvy en paño italiano',
    description: 'Exclusivo diseño confeccionado en fino paño italiano, perfecto para brindar calidez, comodidad y elegancia en la temporada de invierno.',
    availableSizes: ['M', 'L', 'XL'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: DELFINA-CURVY-INVIERNO',
    isFeatured: true,
  },
  {
    id: 'emilia-invierno',
    name: 'Emilia',
    price: 185.00,
    currency: 'PEN',
    category: 'Invierno',
    tag: 'Colección Invierno',
    image: '/gallery/emilia-invierno1.webp',
    images: [
      '/gallery/emilia-invierno1.webp',
      '/gallery/emilia-invierno2.webp'
    ],
    altText: 'Abrigo Emilia en paño italiano',
    description: 'Exclusivo abrigo confeccionado en paño italiano de alta calidad, diseñado para estilizar y abrigar con elegancia durante el invierno.',
    availableSizes: ['M', 'L', 'XL'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: EMILIA-INVIERNO',
    isFeatured: true,
  },
  {
    id: 'gabardina-invierno',
    name: 'Gabardina',
    price: 185.00,
    currency: 'PEN',
    category: 'Invierno',
    tag: 'Colección Invierno',
    image: '/gallery/gabardina-invierno1.webp',
    images: [
      '/gallery/gabardina-invierno1.webp',
      '/gallery/gabardina-invierno2.webp'
    ],
    altText: 'Gabardina elegante en paño italiano',
    description: 'Exclusiva gabardina confeccionada en paño italiano, ideal para brindar abrigo, estilo y elegancia en la temporada de invierno.',
    availableSizes: ['M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: GABARDINA-INVIERNO',
    isFeatured: true,
  },
  {
    id: 'pano-italiano-gardenia-invierno',
    name: 'Paño Italiano Gardenia',
    price: 185.00,
    currency: 'PEN',
    category: 'Invierno',
    tag: 'Colección Invierno',
    image: '/gallery/gardenia-invierno1.webp',
    images: [
      '/gallery/gardenia-invierno1.webp',
      '/gallery/gardenia-invierno2.webp'
    ],
    altText: 'Paño Italiano Gardenia elegante',
    description: 'Exclusivo abrigo en paño italiano diseñado para brindar calidez y elegancia durante la temporada de invierno.',
    availableSizes: ['M', 'L', 'XL'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: PANO-ITALIANO-GARDENIA-INVIERNO',
    isFeatured: true,
  },
  {
    id: 'juego-joyas-1219-accesorio',
    name: 'Juego de Joyas Código-1219',
    price: 45.00,
    currency: 'PEN',
    category: 'Accesorios & Carteras',
    tag: 'Colección Accesorios & Carteras',
    image: '/gallery/1219-accesorio1.webp',
    images: [
      '/gallery/1219-accesorio1.webp'
    ],
    altText: 'Juego de joyas Código-1219 elegante',
    description: 'Exclusivo juego de joyas diseñado para realzar y complementar tus outfits de fiesta y gala.',
    availableSizes: ['Única'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: JOYAS-1219-ACCESORIO',
    isFeatured: true,
  },
  {
    id: 'juego-joyas-1223-accesorio',
    name: 'Juego de Joyas Código-1223',
    price: 38.00,
    currency: 'PEN',
    category: 'Accesorios & Carteras',
    tag: 'Colección Accesorios & Carteras',
    image: '/gallery/1223-accesorio1.webp',
    images: [
      '/gallery/1223-accesorio1.webp'
    ],
    altText: 'Juego de joyas Código-1223 elegante',
    description: 'Exclusivo juego de joyas diseñado para realzar y complementar tus outfits de fiesta y gala.',
    availableSizes: ['Única'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: JOYAS-1223-ACCESORIO',
    isFeatured: true,
  },
  {
    id: 'juego-joyas-1222-accesorio',
    name: 'Juego de Joyas Código-1222',
    price: 30.00,
    currency: 'PEN',
    category: 'Accesorios & Carteras',
    tag: 'Colección Accesorios & Carteras',
    image: '/gallery/1222-accesorio1.webp',
    images: [
      '/gallery/1222-accesorio1.webp'
    ],
    altText: 'Juego de joyas Código-1222 elegante',
    description: 'Exclusivo juego de joyas diseñado para realzar y complementar tus outfits de fiesta y gala.',
    availableSizes: ['Única'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: JOYAS-1222-ACCESORIO',
    isFeatured: true,
  },
  {
    id: 'juego-joyas-1221-accesorio',
    name: 'Juego de Joyas Código-1221',
    price: 38.00,
    currency: 'PEN',
    category: 'Accesorios & Carteras',
    tag: 'Colección Accesorios & Carteras',
    image: '/gallery/1221-accesorio1.webp',
    images: [
      '/gallery/1221-accesorio1.webp'
    ],
    altText: 'Juego de joyas Código-1221 elegante',
    description: 'Exclusivo juego de joyas diseñado para realzar y complementar tus outfits de fiesta y gala.',
    availableSizes: ['Única'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: JOYAS-1221-ACCESORIO',
    isFeatured: true,
  },
  {
    id: 'juego-joyas-1220-accesorio',
    name: 'Juego de Joyas Código-1220',
    price: 48.00,
    currency: 'PEN',
    category: 'Accesorios & Carteras',
    tag: 'Colección Accesorios & Carteras',
    image: '/gallery/1220-accesorio1.webp',
    images: [
      '/gallery/1220-accesorio1.webp'
    ],
    altText: 'Juego de joyas Código-1220 elegante',
    description: 'Exclusivo juego de joyas diseñado para realzar y complementar tus outfits de fiesta y gala.',
    availableSizes: ['Única'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: JOYAS-1220-ACCESORIO',
    isFeatured: true,
  },
  {
    id: 'juego-joyas-1209-accesorio',
    name: 'Juego de Joyas Código-1209',
    price: 35.00,
    currency: 'PEN',
    category: 'Accesorios & Carteras',
    tag: 'Colección Accesorios & Carteras',
    image: '/gallery/1209-accesorio1.webp',
    images: [
      '/gallery/1209-accesorio1.webp'
    ],
    altText: 'Juego de joyas Código-1209 elegante',
    description: 'Exclusivo juego de joyas diseñado para realzar y complementar tus outfits de fiesta y gala.',
    availableSizes: ['Única'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: JOYAS-1209-ACCESORIO',
    isFeatured: true,
  },
  {
    id: 'juego-joyas-1218-accesorio',
    name: 'Juego de Joyas Código-1218',
    price: 38.00,
    currency: 'PEN',
    category: 'Accesorios & Carteras',
    tag: 'Colección Accesorios & Carteras',
    image: '/gallery/1218-accesorio1.webp',
    images: [
      '/gallery/1218-accesorio1.webp'
    ],
    altText: 'Juego de joyas Código-1218 elegante',
    description: 'Exclusivo juego de joyas diseñado para realzar y complementar tus outfits de fiesta y gala.',
    availableSizes: ['Única'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: JOYAS-1218-ACCESORIO',
    isFeatured: true,
  },
  {
    id: 'juego-joyas-1217-accesorio',
    name: 'Juego de Joyas Código-1217',
    price: 38.00,
    currency: 'PEN',
    category: 'Accesorios & Carteras',
    tag: 'Colección Accesorios & Carteras',
    image: '/gallery/1217-accesorio1.webp',
    images: [
      '/gallery/1217-accesorio1.webp'
    ],
    altText: 'Juego de joyas Código-1217 elegante',
    description: 'Exclusivo juego de joyas diseñado para realzar y complementar tus outfits de fiesta y gala.',
    availableSizes: ['Única'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: JOYAS-1217-ACCESORIO',
    isFeatured: true,
  },
  {
    id: 'juego-joyas-1216-accesorio',
    name: 'Juego de Joyas Código-1216',
    price: 35.00,
    currency: 'PEN',
    category: 'Accesorios & Carteras',
    tag: 'Colección Accesorios & Carteras',
    image: '/gallery/1216-accesorio1.webp',
    images: [
      '/gallery/1216-accesorio1.webp'
    ],
    altText: 'Juego de joyas Código-1216 elegante',
    description: 'Exclusivo juego de joyas diseñado para realzar y complementar tus outfits de fiesta y gala.',
    availableSizes: ['Única'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: JOYAS-1216-ACCESORIO',
    isFeatured: true,
  },
  {
    id: 'juego-joyas-1215-accesorio',
    name: 'Juego de Joyas Código-1215',
    price: 25.00,
    currency: 'PEN',
    category: 'Accesorios & Carteras',
    tag: 'Colección Accesorios & Carteras',
    image: '/gallery/1215-accesorio1.webp',
    images: [
      '/gallery/1215-accesorio1.webp'
    ],
    altText: 'Juego de joyas Código-1215 elegante',
    description: 'Exclusivo juego de joyas diseñado para realzar y complementar tus outfits de fiesta y gala.',
    availableSizes: ['Única'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: JOYAS-1215-ACCESORIO',
    isFeatured: true,
  },
  {
    id: 'juego-joyas-1214-accesorio',
    name: 'Juego de Joyas Código-1214',
    price: 25.00,
    currency: 'PEN',
    category: 'Accesorios & Carteras',
    tag: 'Colección Accesorios & Carteras',
    image: '/gallery/1214-accesorio1.webp',
    images: [
      '/gallery/1214-accesorio1.webp'
    ],
    altText: 'Juego de joyas Código-1214 elegante',
    description: 'Exclusivo juego de joyas diseñado para realzar y complementar tus outfits de fiesta y gala.',
    availableSizes: ['Única'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: JOYAS-1214-ACCESORIO',
    isFeatured: true,
  },
  {
    id: 'juego-joyas-1213-accesorio',
    name: 'Juego de Joyas Código-1213',
    price: 25.00,
    currency: 'PEN',
    category: 'Accesorios & Carteras',
    tag: 'Colección Accesorios & Carteras',
    image: '/gallery/1213-accesorio1.webp',
    images: [
      '/gallery/1213-accesorio1.webp'
    ],
    altText: 'Juego de joyas Código-1213 elegante',
    description: 'Exclusivo juego de joyas diseñado para realzar y complementar tus outfits de fiesta y gala.',
    availableSizes: ['Única'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: JOYAS-1213-ACCESORIO',
    isFeatured: true,
  },
  {
    id: 'juego-joyas-1212-accesorio',
    name: 'Juego de Joyas Código-1212',
    price: 25.00,
    currency: 'PEN',
    category: 'Accesorios & Carteras',
    tag: 'Colección Accesorios & Carteras',
    image: '/gallery/1212-accesorio1.webp',
    images: [
      '/gallery/1212-accesorio1.webp'
    ],
    altText: 'Juego de joyas Código-1212 elegante',
    description: 'Exclusivo juego de joyas diseñado para realzar y complementar tus outfits de fiesta y gala.',
    availableSizes: ['Única'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: JOYAS-1212-ACCESORIO',
    isFeatured: true,
  },
  {
    id: 'juego-joyas-1211-accesorio',
    name: 'Juego de Joyas Código-1211',
    price: 45.00,
    currency: 'PEN',
    category: 'Accesorios & Carteras',
    tag: 'Colección Accesorios & Carteras',
    image: '/gallery/1211-accesorio1.webp',
    images: [
      '/gallery/1211-accesorio1.webp'
    ],
    altText: 'Juego de joyas Código-1211 elegante',
    description: 'Exclusivo juego de joyas diseñado para realzar y complementar tus outfits de fiesta y gala.',
    availableSizes: ['Única'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: JOYAS-1211-ACCESORIO',
    isFeatured: true,
  },
  {
    id: 'juego-joyas-1210-accesorio',
    name: 'Juego de Joyas Código-1210',
    price: 38.00,
    currency: 'PEN',
    category: 'Accesorios & Carteras',
    tag: 'Colección Accesorios & Carteras',
    image: '/gallery/1210-accesorio1.webp',
    images: [
      '/gallery/1210-accesorio1.webp'
    ],
    altText: 'Juego de joyas Código-1210 elegante',
    description: 'Exclusivo juego de joyas diseñado para realzar y complementar tus outfits de fiesta y gala.',
    availableSizes: ['Única'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: JOYAS-1210-ACCESORIO',
    isFeatured: true,
  },
  {
    id: 'juego-joyas-1208-accesorio',
    name: 'Juego de Joyas Código-1208',
    price: 38.00,
    currency: 'PEN',
    category: 'Accesorios & Carteras',
    tag: 'Colección Accesorios & Carteras',
    image: '/gallery/1208-accesorio1.webp',
    images: [
      '/gallery/1208-accesorio1.webp'
    ],
    altText: 'Juego de joyas Código-1208 elegante',
    description: 'Exclusivo juego de joyas diseñado para realzar y complementar tus outfits de fiesta y gala.',
    availableSizes: ['Única'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: JOYAS-1208-ACCESORIO',
    isFeatured: true,
  },
  {
    id: 'juego-joyas-1207-accesorio',
    name: 'Juego de Joyas Código-1207',
    price: 38.00,
    currency: 'PEN',
    category: 'Accesorios & Carteras',
    tag: 'Colección Accesorios & Carteras',
    image: '/gallery/1207-accesorio1.webp',
    images: [
      '/gallery/1207-accesorio1.webp'
    ],
    altText: 'Juego de joyas Código-1207 elegante',
    description: 'Exclusivo juego de joyas diseñado para realzar y complementar tus outfits de fiesta y gala.',
    availableSizes: ['Única'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: JOYAS-1207-ACCESORIO',
    isFeatured: true,
  },
  {
    id: 'juego-joyas-1201-accesorio',
    name: 'Juego de Joyas Código-1201',
    price: 38.00,
    currency: 'PEN',
    category: 'Accesorios & Carteras',
    tag: 'Colección Accesorios & Carteras',
    image: '/gallery/1201-accesorio1.webp',
    images: [
      '/gallery/1201-accesorio1.webp',
    ],
    altText: 'Juego de joyas Código-1201 elegante',
    description: 'Exclusivo juego de joyas diseñado para realzar y complementar tus outfits de fiesta y gala.',
    availableSizes: ['Única'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: JOYAS-1201-ACCESORIO',
    isFeatured: true,
  },
  {
    id: 'juego-joyas-1202-accesorio',
    name: 'Juego de Joyas Código-1202',
    price: 38.00,
    currency: 'PEN',
    category: 'Accesorios & Carteras',
    tag: 'Colección Accesorios & Carteras',
    image: '/gallery/1202-accesorio1.webp',
    images: [
      '/gallery/1202-accesorio1.webp',
    ],
    altText: 'Juego de joyas Código-1202 elegante',
    description: 'Exclusivo juego de joyas diseñado para realzar y complementar tus outfits de fiesta y gala.',
    availableSizes: ['Única'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: JOYAS-1202-ACCESORIO',
    isFeatured: true,
  },
  {
    id: 'juego-joyas-1203-accesorio',
    name: 'Juego de Joyas Código-1203',
    price: 38.00,
    currency: 'PEN',
    category: 'Accesorios & Carteras',
    tag: 'Colección Accesorios & Carteras',
    image: '/gallery/1203-accesorio1.webp',
    images: [
      '/gallery/1203-accesorio1.webp',
    ],
    altText: 'Juego de joyas Código-1203 elegante',
    description: 'Exclusivo juego de joyas diseñado para realzar y complementar tus outfits de fiesta y gala.',
    availableSizes: ['Única'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: JOYAS-1203-ACCESORIO',
    isFeatured: true,
  },
  {
    id: 'juego-joyas-1204-accesorio',
    name: 'Juego de Joyas Código-1204',
    price: 45.00,
    currency: 'PEN',
    category: 'Accesorios & Carteras',
    tag: 'Colección Accesorios & Carteras',
    image: '/gallery/1204-accesorio1.webp',
    images: [
      '/gallery/1204-accesorio1.webp',
    ],
    altText: 'Juego de joyas Código-1204 elegante',
    description: 'Exclusivo juego de joyas diseñado para realzar y complementar tus outfits de fiesta y gala.',
    availableSizes: ['Única'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: JOYAS-1204-ACCESORIO',
    isFeatured: true,
  },
  {
    id: 'juego-joyas-1205-accesorio',
    name: 'Juego de Joyas Código-1205',
    price: 55.00,
    currency: 'PEN',
    category: 'Accesorios & Carteras',
    tag: 'Colección Accesorios & Carteras',
    image: '/gallery/1205-accesorio1.webp',
    images: [
      '/gallery/1205-accesorio1.webp',
    ],
    altText: 'Juego de joyas Código-1205 elegante',
    description: 'Exclusivo juego de joyas diseñado para realzar y complementar tus outfits de fiesta y gala.',
    availableSizes: ['Única'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: JOYAS-1205-ACCESORIO',
    isFeatured: true,
  },
  {
    id: 'manite-lizet-5023-5-accesorio',
    name: 'Manite Lizet 5023-5',
    price: 75.00,
    currency: 'PEN',
    category: 'Accesorios & Carteras',
    tag: 'Colección Accesorios & Carteras',
    image: '/gallery/lizet-accesorio1.webp',
    images: [
      '/gallery/lizet-accesorio1.webp',
    ],
    altText: 'Cartera Manite Lizet 5023-5 elegante',
    description: 'Exclusivo accesorio ideal para complementar tus prendas en eventos de fiesta y ocasiones especiales.',
    availableSizes: ['Única'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: MANITE-LIZET-5023-5-ACCESORIO',
    isFeatured: true,
  },
  {
    id: 'juego-joyas-1206-accesorio',
    name: 'Juego de Joyas Código-1206',
    price: 25.00,
    currency: 'PEN',
    category: 'Accesorios & Carteras',
    tag: 'Colección Accesorios & Carteras',
    image: '/gallery/1206-accesorio1.webp',
    images: [
      '/gallery/1206-accesorio1.webp',
    ],
    altText: 'Juego de joyas Código-1206 elegante',
    description: 'Exclusivo juego de joyas diseñado para realzar y complementar tus outfits de fiesta y gala.',
    availableSizes: ['Única'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: JOYAS-1206-ACCESORIO',
    isFeatured: true,
  },
  {
    id: 'manite-samanta-5020-2-accesorio',
    name: 'Manite Samanta 5020-2',
    price: 155.00,
    currency: 'PEN',
    category: 'Accesorios & Carteras',
    tag: 'Colección Accesorios & Carteras',
    image: '/gallery/samanta-accesorio1.webp',
    images: [
      '/gallery/samanta-accesorio1.webp',
    ],
    altText: 'Cartera Manite Samanta 5020-2 elegante',
    description: 'Exclusivo accesorio ideal para complementar tus prendas en eventos de fiesta y ocasiones especiales.',
    availableSizes: ['Única'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: MANITE-SAMANTA-5020-2-ACCESORIO',
    isFeatured: true,
  },
  {
    id: 'manite-sami-5021-3-accesorio',
    name: 'Manite Sami 5021-3',
    price: 135.00,
    currency: 'PEN',
    category: 'Accesorios & Carteras',
    tag: 'Colección Accesorios & Carteras',
    image: '/gallery/sami-accesorio1.webp',
    images: [
      '/gallery/sami-accesorio1.webp',
    ],
    altText: 'Cartera Manite Sami 5021-3 elegante',
    description: 'Exclusivo accesorio ideal para complementar tus prendas en eventos de fiesta y ocasiones especiales.',
    availableSizes: ['Única'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: MANITE-SAMI-5021-3-ACCESORIO',
    isFeatured: true,
  },
  {
    id: 'manite-maribel-5022-4-accesorio',
    name: 'Manite Maribel 5022-4',
    price: 75.00,
    currency: 'PEN',
    category: 'Accesorios & Carteras',
    tag: 'Colección Accesorios & Carteras',
    image: '/gallery/maribel-accesorio1.webp',
    images: [
      '/gallery/maribel-accesorio1.webp',
    ],
    altText: 'Cartera Manite Maribel 5022-4 elegante',
    description: 'Exclusivo accesorio ideal para complementar tus prendas en eventos de fiesta y ocasiones especiales.',
    availableSizes: ['Única'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: MANITE-MARIBEL-5022-4-ACCESORIO',
    isFeatured: true,
  },
  {
    id: 'manite-lili-5019-1-accesorio',
    name: 'Manite Lili 5019-1',
    price: 135.00,
    currency: 'PEN',
    category: 'Accesorios & Carteras',
    tag: 'Colección Accesorios & Carteras',
    image: '/gallery/lili-accesorio1.webp',
    images: [
      '/gallery/lili-accesorio1.webp',
    ],
    altText: 'Cartera Manite Lili 5019-1 elegante',
    description: 'Exclusivo accesorio ideal para complementar tus prendas en eventos de fiesta y ocasiones especiales.',
    availableSizes: ['Única'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: MANITE-LILI-5019-1-ACCESORIO',
    isFeatured: true,
  },
  {
    id: 'maylin-corto',
    name: 'Maylin',
    price: 185.00,
    currency: 'PEN',
    category: 'Vestidos cortos',
    tag: 'Colección Vestidos Cortos',
    image: '/gallery/maylin-corto2.webp',
    images: [
      '/gallery/maylin-corto2.webp',
      '/gallery/maylin-corto1.webp'
    ],
    altText: 'Vestido corto Maylin en Licra brilloso con corset posterior',
    description: 'Elegante vestido corto confeccionado en tela Licra brilloso. Diseñado con corset en la parte posterior para un ajuste estilizado.',
    availableSizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: MAYLIN-CORTO',
    isFeatured: true,
  },
  {
    id: 'sydney-conjunto',
    name: 'Sydney',
    price: 165.00,
    currency: 'PEN',
    category: 'Conjuntos',
    tag: 'Colección Conjuntos',
    image: '/gallery/sydney-conjunto1.webp',
    images: [
      '/gallery/sydney-conjunto1.webp',
      '/gallery/sydney-conjunto2.webp'
    ],
    altText: 'Conjunto Sydney en Katania entera',
    description: 'Elegante y cómodo conjunto confeccionado en tela Katania entera.',
    availableSizes: ['M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: SYDNEY-CONJUNTO',
    isFeatured: true,
  },
  {
    id: 'chaleco-adele-invierno',
    name: 'Chaleco Adele',
    price: 185.00,
    currency: 'PEN',
    category: 'Colección Invierno',
    tag: 'Colección Invierno',
    image: '/gallery/adele-invierno1.webp',
    images: [
      '/gallery/adele-invierno1.webp',
      '/gallery/adele-invierno2.webp'
    ],
    altText: 'Chaleco Adele en Paño Italiano para la colección de invierno',
    description: 'Elegante y cálido chaleco confeccionado en Paño Italiano, ideal para complementar tus outfits de invierno.',
    availableSizes: ['M', 'L', 'XL'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: CHALECO-ADELE-INVIERNO',
    isFeatured: true,
  },
  {
    id: 'zafiro-enterizos',
    name: 'Zafiro',
    price: 95.00,
    currency: 'PEN',
    category: 'ENTERIZOS',
    tag: 'Colección Enterizos',
    image: '/gallery/Zafiro-enterizos1.webp',
    images: [
      '/gallery/Zafiro-enterizos1.webp',
      '/gallery/Zafiro-enterizos2.webp'
    ],
    altText: 'Enterizo Zafiro en Scuba',
    description: 'Elegante enterizo confeccionado en Scuba.',
    availableSizes: ['M', 'L', 'XL'],
    colors: [
      { name: 'consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: ZAFIRO-ENTERIZOS',
    isFeatured: true,
  },
  {
    id: 'zamira-formales',
    name: 'Zamira',
    price: 185.00,
    currency: 'PEN',
    category: 'VESTIDOS FORMALES',
    tag: 'Colección Vestidos formales',
    image: '/gallery/zamira-formales1.webp',
    images: [
      '/gallery/zamira-formales1.webp',
      '/gallery/zamira-formales2.webp'
    ],
    altText: 'Vestido Zamira en Gasa dorada',
    description: 'Elegante vestido confeccionado en Gasa dorada.',
    availableSizes: ['M', 'L', 'XL'],
    colors: [
      { name: 'consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: ZAMIRA-FORMALES',
    isFeatured: true,
  },
  {
    id: 'jhudith-1-pieza-fiesta',
    name: 'Jhudith 1 pieza',
    price: 285.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta y Gala',
    image: '/gallery/jhudith-fiesta1.webp',
    images: [
      '/gallery/jhudith-fiesta1.webp',
    ],
    altText: 'Vestido Jhudith 1 pieza en Tull con glitter y Gasa',
    description: 'Versátil vestido1 pieza diseñado con top en tull',
    availableSizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: JHUDITH-FIESTA',
    isFeatured: true,
  },
  {
    id: 'yuri-verano',
    name: 'Yuri',
    price: 265.00,
    currency: 'PEN',
    category: 'Vestidos de verano',
    tag: 'Colección Verano',
    image: '/gallery/yuri-verano1.webp',
    images: [
      '/gallery/yuri-verano1.webp',
    ],
    altText: 'Vestido Yuri en Loma Scuba para la colección de verano',
    description: 'Elegante y fresco vestido de la colección de verano confeccionado en tela Loma Scuba.',
    availableSizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: YURI-VERANO',
    isFeatured: true,
  },
  {
    id: 'abigail-verano',
    name: 'Abigail',
    price: 285.00,
    currency: 'PEN',
    category: 'Vestidos de verano',
    tag: 'Colección Verano',
    image: '/gallery/abigail-verano1.webp',
    images: [
      '/gallery/abigail-verano1.webp',
      '/gallery/abigail-verano2.webp'
    ],
    altText: 'Vestido Abigail para la colección de verano',
    description: 'Elegante y fresco vestido de la colección de verano, ideal para ocasiones especiales.',
    availableSizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: ABIGAIL-VERANO',
    isFeatured: true,
  },
  {
    id: 'cosmic-fiesta',
    name: 'Cosmic',
    price: 235.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta y Gala',
    image: '/gallery/cosmic-fiesta1.webp',
    images: [
      '/gallery/cosmic-fiesta1.webp',
      '/gallery/cosmic-fiesta2.webp'
    ],
    altText: 'Vestido Cosmic en Satin con corset posterior',
    description: 'Elegante vestido confeccionado en tela Satin. Cuenta con corset ajustable en la parte posterior.',
    availableSizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: COSMIC-FIESTA',
    isFeatured: true,
  },
  {
    id: 'grecia-verano',
    name: 'Grecia',
    price: 265.00,
    currency: 'PEN',
    category: 'Vestidos de verano',
    tag: 'Colección Verano',
    image: '/gallery/grecia-verano1.webp',
    images: [
      '/gallery/grecia-verano1.webp',
    ],
    altText: 'Vestido Grecia para la colección de verano',
    description: 'Elegante y fresco vestido de la colección de verano con detalle en escote y caída de capa, ideal para ocasiones especiales.',
    availableSizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Rosa Pastel', hex: '#F4C2C2' },
      { name: 'Azul Celeste', hex: '#AEC6CF' },
      { name: 'Amarillo Pastel', hex: '#FFF4A3' },
      { name: 'Negro', hex: '#1C1C1C' }
    ],
    refCode: 'REF: GRECIA-VERANO',
    isFeatured: true,
  },
  {
    id: 'cira-fiesta',
    name: 'Cira',
    price: 275.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta y Gala',
    image: '/gallery/cira-fiesta1.webp',
    images: [
      '/gallery/cira-fiesta1.webp',
      '/gallery/cira-fiesta2.webp'
    ],
    altText: 'Vestido Cira en Satin con corset posterior',
    description: 'Elegante vestido confeccionado en tela Satin. Cuenta con corset ajustable en la parte posterior.',
    availableSizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: CIRA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'eunice-cortos',
    name: 'Eunice',
    price: 265.00,
    currency: 'PEN',
    category: 'Vestidos cortos',
    tag: 'Colección Cortos',
    image: '/gallery/eunice-cortos1.webp',
    images: [
      '/gallery/eunice-cortos1.webp',
      '/gallery/eunice-cortos2.webp'
    ],
    altText: 'Vestido corto Eunice en Versace con lazos y corset posterior',
    description: 'Elegante vestido corto confeccionado en tela Versace. Cuenta con detalles de lazos en los hombros y corset ajustable en la parte posterior.',
    availableSizes: ['XS', 'S', 'M'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: EUNICE-CORTOS',
    isFeatured: true,
  },
  {
    id: 'kendall-verano',
    name: 'Kendall',
    price: 265.00,
    currency: 'PEN',
    category: 'Vestidos de verano',
    tag: 'Colección Verano',
    image: '/gallery/kendall-verano1.webp',
    images: [
      '/gallery/kendall-verano1.webp',
    ],
    altText: 'Vestido Kendall para la colección de verano',
    description: 'Elegante y fresco vestido de la colección de verano, ideal para ocasiones especiales.',
    availableSizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Marrón Oscuro', hex: '#402115' },
      { name: 'Azul Marino', hex: '#16234D' },
      { name: 'Blanco', hex: '#FFFFFF' },
      { name: 'Azul Celeste', hex: '#87CEEB' }
    ],
    refCode: 'REF: KENDALL-VERANO',
    isFeatured: true,
  },
  {
    id: 'gladys-gala',
    name: 'Gladys',
    price: 285.00,
    currency: 'PEN',
    category: 'Fiesta y Gala',
    tag: 'Colección Fiesta y Gala',
    image: '/gallery/gladys-fiesta1.webp',
    images: [
      '/gallery/gladys-fiesta1.webp',
      '/gallery/gladys-fiesta2.webp'
    ],
    altText: 'Vestido Gladys en Scuba Brillo con corset posterior',
    description: 'Elegante vestido confeccionado en tela Scuba brillo. Cuenta con corset ajustable en la parte posterior.',
    availableSizes: ['S', 'M'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: GLADYS-FIESTA',
    isFeatured: true,
  },
  {
    id: 'almendra-gala',
    name: 'Almendra',
    price: 265.00,
    currency: 'PEN',
    category: 'Fiesta y Gala',
    tag: 'Colección Fiesta y Gala',
    image: '/gallery/almendra-fiesta1.webp',
    images: [
      '/gallery/almendra-fiesta1.webp',
      '/gallery/almendra-fiesta2.webp'
    ],
    altText: 'Vestido Almendra en Satin Plicado con corset posterior',
    description: 'Elegante vestido confeccionado en tela Satin plisado. Cuenta con corset ajustable en la parte posterior.',
    availableSizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: ALMENDRA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'dione-2-en-1-gala',
    name: 'Dione 2 en 1',
    price: 265.00,
    currency: 'PEN',
    category: 'Fiesta y Gala',
    tag: 'Colección Fiesta y Gala',
    image: '/gallery/dione-gala1.webp',
    images: [
      '/gallery/dione-gala1.webp',
    ],
    altText: 'Vestido Dione 2 en 1 con falda removible y estola',
    description: 'Versátil vestido 2 en 1 confeccionado con top en tela Katania y parte inferior en Gasa. Incluye falda removible y estola para el cuello.',
    availableSizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Perla', hex: '#FFFFFF' },
      { name: 'Rosa', hex: '#F8C8DC' },
      { name: 'Amarillo', hex: '#FFE5B4' },
      { name: 'Verde Olivo', hex: '#8A9A86' },
      { name: 'Acero', hex: '#4682B4' },
      { name: 'Azul Noche', hex: '#0B1B3D' },
      { name: 'Guinda', hex: '#580F1D' },
      { name: 'Marrón', hex: '#3E2723' }
    ],
    refCode: 'REF: DIONE-2-EN-1-GALA',
    isFeatured: true,
  },
  {
    id: 'ariel-importados',
    name: 'Ariel',
    price: 385.00,
    currency: 'PEN',
    category: 'Vestidos importados',
    tag: 'Colección Importados',
    image: '/gallery/ariel-importados1.webp',
    images: [
      '/gallery/ariel-importados1.webp',
      '/gallery/ariel-importados2.webp'
    ],
    altText: 'Vestido Ariel en Lentejuelas con corset posterior',
    description: 'Elegante vestido importado confeccionado en lentejuelas. Cuenta con corset ajustable en la parte posterior.',
    availableSizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: ARIEL-IMPORTADOS',
    isFeatured: true,
  },
  {
    id: 'fabiola-importados',
    name: 'Fabiola',
    price: 385.00,
    currency: 'PEN',
    category: 'Vestidos importados',
    tag: 'Colección Importados',
    image: '/gallery/fabiola-importados1.webp',
    images: [
      '/gallery/fabiola-importados1.webp',
      '/gallery/fabiola-importados2.webp'
    ],
    altText: 'Vestido Fabiola en Lentejuelas con corset posterior',
    description: 'Elegante vestido importado confeccionado en lentejuelas. Cuenta con corset ajustable en la parte posterior.',
    availableSizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: FABIOLA-IMPORTADOS',
    isFeatured: true,
  },
  {
    id: 'alya-conjuntos',
    name: 'Alya',
    price: 235.00,
    currency: 'PEN',
    category: 'Conjuntos',
    tag: 'Colección Conjuntos',
    image: '/gallery/alya-conjuntos1.webp',
    images: [
      '/gallery/alya-conjuntos1.webp',
      '/gallery/alya-conjuntos2.webp',
      '/gallery/alya-conjuntos3.webp'
    ],
    altText: 'Conjunto Alya en Katania',
    description: 'Elegante conjunto confeccionado en tela Katania.',
    availableSizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: ALYA-CONJUNTOS',
    isFeatured: true,
  },
  {
    id: 'erika-conjuntos',
    name: 'Erika',
    price: 235.00,
    currency: 'PEN',
    category: 'Conjuntos',
    tag: 'Colección Conjuntos',
    image: '/gallery/erika-conjuntos1.webp',
    images: [
      '/gallery/erika-conjuntos1.webp',
      '/gallery/erika-conjuntos2.webp'
    ],
    altText: 'Conjunto Erika en Lino Prada',
    description: 'Elegante conjunto confeccionado en tela Lino Prada.',
    availableSizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: ERIKA-CONJUNTOS',
    isFeatured: true,
  },
  {
    id: 'blazer-corte-princesa-conjuntos',
    name: 'Blazer Corte Princesa',
    price: 155.00,
    currency: 'PEN',
    category: 'Conjuntos',
    tag: 'Colección Conjuntos',
    image: '/gallery/blazer-conjuntos1.webp',
    images: [
      '/gallery/blazer-conjuntos1.webp'
    ],
    altText: 'Blazer Corte Princesa',
    description: 'Elegante blazer con diseño corte princesa, ideal para complementar tu conjunto.',
    availableSizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Camel', hex: '#C19A6B' },
      { name: 'Marrón Oscuro', hex: '#3B2F2F' },
      { name: 'Beige Clarito', hex: '#E5D3B3' },
      { name: 'Blanco Humo', hex: '#F5F5F5' },
      { name: 'Azul Marino', hex: '#1B263B' },
      { name: 'Negro', hex: '#1C1C1C' }
    ],
    refCode: 'REF: BLAZER-CORTE-PRINCESA-CONJUNTOS',
    isFeatured: true,
  },
  {
    id: 'cristina-curvy',
    name: 'Cristina (Curvy)',
    price: 285.00,
    currency: 'PEN',
    category: 'Curvy (talla plus)',
    tag: 'Colección Curvy',
    image: '/gallery/cristina-curvy1.webp',
    images: [
      '/gallery/cristina-curvy1.webp',
    ],
    altText: 'Vestido Cristina (Curvy) en Satin',
    description: 'Elegante vestido confeccionado en tela Satin. Cuenta con corset ajustable en la parte posterior.',
    availableSizes: ['L', 'XL'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: CRISTINA-CURVY',
    isFeatured: true,
  },
  {
    id: 'brunela-curvy',
    name: 'Brunela (Curvy)',
    price: 285.00,
    currency: 'PEN',
    category: 'Curvy (talla plus)',
    tag: 'Colección Curvy',
    image: '/gallery/brunela-curvy1.webp',
    images: [
      '/gallery/brunela-curvy1.webp',
    ],
    altText: 'Vestido Brunela (Curvy) en Satin',
    description: 'Elegante vestido confeccionado en tela Satin. Cuenta con corset ajustable en la parte posterior.',
    availableSizes: ['L', 'XL'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: BRUNELA-CURVY',
    isFeatured: true,
  },
  {
    id: 'mafer-verano',
    name: 'Mafer',
    price: 285.00,
    currency: 'PEN',
    category: 'Vestidos de verano',
    tag: 'Colección Verano',
    image: '/gallery/mafer-verano1.webp',
    images: [
      '/gallery/mafer-verano1.webp',
      '/gallery/mafer-verano2.webp'
    ],
    altText: 'Vestido Mafer para la colección de verano',
    description: 'Elegante y fresco vestido de la colección de verano, ideal para ocasiones especiales.',
    availableSizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: MAFER-VERANO',
    isFeatured: true,
  },
  {
    id: 'belisa-verano',
    name: 'Belisa',
    price: 285.00,
    currency: 'PEN',
    category: 'Vestidos de verano',
    tag: 'Colección Verano',
    image: '/gallery/belisa-verano1.webp',
    images: [
      '/gallery/belisa-verano1.webp',
      '/gallery/belisa-verano2.webp'
    ],
    altText: 'Vestido Belisa para la colección de verano',
    description: 'Elegante y fresco vestido de la colección de verano, ideal para ocasiones especiales.',
    availableSizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: BELISA-VERANO',
    isFeatured: true,
  },
  {
    id: 'lucia-verano',
    name: 'Lucia',
    price: 285.00,
    currency: 'PEN',
    category: 'Vestidos de verano',
    tag: 'Colección Verano',
    image: '/gallery/lucia-verano1.webp',
    images: [
      '/gallery/lucia-verano1.webp',
      '/gallery/lucia-verano2.webp'
    ],
    altText: 'Vestido Lucia para la colección de verano',
    description: 'Elegante y fresco vestido de la colección de verano, ideal para ocasiones especiales.',
    availableSizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: LUCIA-VERANO',
    isFeatured: true,
  },
  {
    id: 'nefertari-curvy',
    name: 'Nefertari (Curvy)',
    price: 325.00,
    currency: 'PEN',
    category: 'Curvy (talla plus)',
    tag: 'Colección Curvy',
    image: '/gallery/nefertari-curvy1.webp',
    images: [
      '/gallery/nefertari-curvy1.webp',
      '/gallery/nefertari-curvy2.webp'
    ],
    altText: 'Vestido Nefertari (Curvy) en Gasa Americana',
    description: 'Elegante vestido confeccionado en tela Gasa Americana. Cuenta con corset ajustable en la parte posterior.',
    availableSizes: ['L', 'XL', 'XXL'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: NEFERTARI-CURVY',
    isFeatured: true,
  },
  {
    id: 'rous-verano',
    name: 'Rous',
    price: 285.00,
    currency: 'PEN',
    category: 'Vestidos de verano',
    tag: 'Colección Verano',
    image: '/gallery/rous-verano1.webp',
    images: [
      '/gallery/rous-verano1.webp',
      '/gallery/rous-verano2.webp'
    ],
    altText: 'Vestido Rous para la colección de verano',
    description: 'Elegante y fresco vestido de la colección de verano, ideal para ocasiones especiales.',
    availableSizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: ROUS-VERANO',
    isFeatured: true,
  },
  {
    id: 'nimia-verano',
    name: 'Nimia',
    price: 285.00,
    currency: 'PEN',
    category: 'Vestidos de verano',
    tag: 'Colección Verano',
    image: '/gallery/nimia-verano1.webp',
    images: [
      '/gallery/nimia-verano1.webp',
    ],
    altText: 'Vestido Nimia para la colección de verano',
    description: 'Elegante y fresco vestido de la colección de verano, ideal para ocasiones especiales.',
    availableSizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: NIMIA-VERANO',
    isFeatured: true,
  },
  {
    id: 'clariza-verano',
    name: 'Clariza',
    price: 285.00,
    currency: 'PEN',
    category: 'Vestidos de verano',
    tag: 'Colección Verano',
    image: '/gallery/clariza-verano1.webp',
    images: [
      '/gallery/clariza-verano1.webp',
      '/gallery/clariza-verano2.webp'
    ],
    altText: 'Vestido Clariza para la colección de verano',
    description: 'Elegante y fresco vestido de la colección de verano, ideal para ocasiones especiales.',
    availableSizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: CLARIZA-VERANO',
    isFeatured: true,
  },
  {
    id: 'reveca-curvy',
    name: 'Reveca (Curvy)',
    price: 385.00,
    currency: 'PEN',
    category: 'Curvy (talla plus)',
    tag: 'Colección Curvy',
    image: '/gallery/reveca-curvy1.webp',
    images: [
      '/gallery/reveca-curvy1.webp',
      '/gallery/reveca-curvy2.webp'
    ],
    altText: 'Vestido Reveca (Curvy) en Versace y Glitter Brillo',
    description: 'Elegante vestido confeccionado con falda en tela Versace y detalles de glitter brillo en la parte superior. Cuenta con corset ajustable en la parte posterior.',
    availableSizes: ['L', 'XL', 'XXL'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: REVECA-CURVY',
    isFeatured: true,
  },
  {
    id: 'sibia-fiesta',
    name: 'Sibia',
    price: 265.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/sibia-fiesta1.webp',
    images: [
      '/gallery/sibia-fiesta1.webp',
      '/gallery/sibia-fiesta2.webp'
    ],
    altText: 'Vestido Sibia en Satín con corset posterior',
    description: 'Elegante vestido confeccionado en tela satín. Cuenta con corset ajustable en la parte posterior.',
    availableSizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: SIBIA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'tiana-fiesta',
    name: 'Tiana',
    price: 265.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/tiana-fiesta1.webp',
    images: [
      '/gallery/tiana-fiesta1.webp',
      '/gallery/tiana-fiesta2.webp'
    ],
    altText: 'Vestido Tiana en Satín Plisado con corset posterior',
    description: 'Elegante vestido confeccionado en satín plisado. Cuenta con corset ajustable en la parte posterior.',
    availableSizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: TIANA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'jessy-fiesta',
    name: 'Jessy',
    price: 375.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/jessy-fiesta1.webp',
    images: [
      '/gallery/jessy-fiesta1.webp',
      '/gallery/jessy-fiesta2.webp'
    ],
    altText: 'Vestido Jessy en Gasa Americana, Brucelas, Encaje y Mangas 3/4 de Tull',
    description: 'Elegante vestido confeccionado en gasa americana con detalles de brucelas y encaje en el busto, complementado con mangas 3/4 de tull. Cuenta con corset ajustable en la parte posterior.',
    availableSizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: JESSY-FIESTA',
    isFeatured: true,
  },
  {
    id: 'nova-fiesta',
    name: 'Nova',
    price: 185.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/nova-fiesta1.webp',
    images: [
      '/gallery/nova-fiesta1.webp',
    ],
    altText: 'Vestido Nova en Satin con corset posterior',
    description: 'Elegante vestido confeccionado en tela Satin. Cuenta con corset ajustable en la parte posterior.',
    availableSizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: NOVA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'yovana-cortos',
    name: 'Yovana',
    price: 185.00,
    currency: 'PEN',
    category: 'Vestidos cortos',
    tag: 'Vestidos Cortos',
    image: '/gallery/yovana-cortos1.webp',
    images: [
      '/gallery/yovana-cortos1.webp',
      '/gallery/yovana-cortos2.webp'
    ],
    altText: 'Vestido corto Yovana en Scuba Brillos',
    description: 'Elegante vestido corto confeccionado en tela Scuba con brillos. Cuenta con corset ajustable en la parte posterior.',
    availableSizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: YOVANA-CORTOS',
    isFeatured: true,
  },
  {
    id: 'zoraya-cortos',
    name: 'Zoraya',
    price: 225.00,
    currency: 'PEN',
    category: 'Vestidos cortos',
    tag: 'Vestidos Cortos',
    image: '/gallery/zoraya-cortos1.webp',
    images: [
      '/gallery/zoraya-cortos1.webp',
      '/gallery/zoraya-cortos2.webp'
    ],
    altText: 'Vestido corto Zoraya en Satín Foil',
    description: 'Elegante vestido corto confeccionado en satín foil con acabado brillante. Cuenta con corset ajustable en la parte posterior.',
    availableSizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: ZORAYA-CORTOS',
    isFeatured: true,
  },
  {
    id: 'priscila-cortos',
    name: 'Priscila',
    price: 185.00,
    currency: 'PEN',
    category: 'Vestidos cortos',
    tag: 'Vestidos Cortos',
    image: '/gallery/priscila-corto1.webp',
    images: [
      '/gallery/priscila-corto1.webp',
      '/gallery/priscila-corto2.webp'
    ],
    altText: 'Vestido corto Priscila en Satín Foil',
    description: 'Elegante vestido corto confeccionado en satín foil con un delicado brillo. Cuenta con corset ajustable en la parte posterior.',
    availableSizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: PRISCILA-CORTOS',
    isFeatured: true,
  },
  {
    id: 'luana-corto',
    name: 'Luana',
    price: 185.00,
    currency: 'PEN',
    category: 'Vestidos cortos',
    tag: 'Vestidos Cortos',
    image: '/gallery/luana-cortos1.webp',
    images: [
      '/gallery/luana-cortos1.webp',
      '/gallery/luana-cortos2.webp'
    ],
    altText: 'Vestido corto Luana en Satín',
    description: 'Elegante vestido corto confeccionado en satín con acabado suave y excelente caída. Cuenta con corset ajustable en la parte posterior.',
    availableSizes: ['XS', 'S', 'M'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: LUANA-CORTO',
    isFeatured: true,
  },
  {
    id: 'ivette-corto',
    name: 'Ivette',
    price: 185.00,
    currency: 'PEN',
    category: 'Vestidos cortos',
    tag: 'Vestidos Cortos',
    image: '/gallery/ivette-corto1.webp',
    images: [
      '/gallery/ivette-corto1.webp',
      '/gallery/ivette-corto2.webp'
    ],
    altText: 'Vestido corto Ivette en Licra',
    description: 'Elegante vestido corto confeccionado en licra de excelente horma. Cuenta con corset ajustable en la parte posterior.',
    availableSizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Azul Marino', hex: '#1C2E4A' },
      { name: 'Azulino', hex: '#0A3BC1' },
      { name: 'Verde Cemento / Olivo Claro', hex: '#638258' },
      { name: 'Rojo', hex: '#C80F2E' },
      { name: 'Verde Botella', hex: '#134B3B' },
      { name: 'Gris Grafito Escarchado', hex: '#535960' },
      { name: 'Lila Light', hex: '#A892EC' },
      { name: 'Beige / Champagne', hex: '#E3C8A0' },
      { name: 'Marrón Chocolate', hex: '#3B2326' },
      { name: 'Vino / Borgoña', hex: '#631226' },
      { name: 'Terracota / Cobre', hex: '#B85934' },
      { name: 'Negro', hex: '#121212' },
      { name: 'Palo Rosa', hex: '#B8869B' }
    ],
    refCode: 'REF: IVETTE-CORTO',
    isFeatured: true,
  },
  {
    id: 'oralys-cortos',
    name: 'Oralys',
    price: 225.00,
    currency: 'PEN',
    category: 'Vestidos cortos',
    tag: 'Vestidos Cortos',
    image: '/gallery/oralys-cortos1.webp',
    images: [
      '/gallery/oralys-cortos1.webp',
      '/gallery/oralys-cortos2.webp'
    ],
    altText: 'Vestido corto Oralys en Satín Foil',
    description: 'Elegante vestido corto confeccionado en satín foil con acabado brillante y sofisticado. Cuenta con corset ajustable en la parte posterior.',
    availableSizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: ORALYS-CORTOS',
    isFeatured: true,
  },
  {
    id: 'nella-corto',
    name: 'Nella',
    price: 185.00,
    currency: 'PEN',
    category: 'Vestidos cortos',
    tag: 'Vestidos Cortos',
    image: '/gallery/nella-cortos1.webp',
    images: [
      '/gallery/nella-cortos1.webp',
    ],
    altText: 'Vestido corto Nella en Satín',
    description: 'Elegante vestido corto confeccionado en satín de excelente caída. Cuenta con corset ajustable en la parte posterior.',
    availableSizes: ['XS', 'S', 'M'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: NELLA-CORTO',
    isFeatured: true,
  },
  {
    id: 'magdalena-curvy',
    name: 'Magdalena (Curvy)',
    price: 285.00,
    currency: 'PEN',
    category: 'Curvy (talla plus)',
    tag: 'Colección Curvy',
    image: '/gallery/magdalena-curvy1.webp',
    images: [
      '/gallery/magdalena-curvy1.webp',
      '/gallery/magdalena-curvy2.webp'
    ],
    altText: 'Vestido Magdalena (Curvy) en Satin Milano',
    description: 'Elegante vestido confeccionado en tela Satin Milano. Cuenta con corset en la parte posterior.',
    availableSizes: ['M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: MAGDALENA-CURVY',
    isFeatured: true,
  },
  {
    id: 'keysi-corto',
    name: 'Keysi',
    price: 265.00,
    currency: 'PEN',
    category: 'Vestidos cortos',
    tag: 'Vestidos Cortos',
    image: '/gallery/keysi-corto1.webp',
    images: [
      '/gallery/keysi-corto1.webp',
      '/gallery/keysi-corto2.webp'
    ],
    altText: 'Vestido corto Keysi en Encaje y Tull Mesh Escarchado',
    description: 'Elegante vestido corto confeccionado con encaje en la parte del busto y falda de tull mesh escarchado. Cuenta con corset ajustable en la parte posterior.',
    availableSizes: ['XS', 'S', 'M'],
    colors: [
      { name: 'Celeste', hex: '#8FBCE8' },
      { name: 'Rosa Nude', hex: '#FCEBE6' },
      { name: 'Nude', hex: '#FEF3D6' },
      { name: 'Palo Rosa', hex: '#E07EB3' },
      { name: 'Lila', hex: '#C29FD7' },
      { name: 'Perla', hex: '#FFFFFF' },
      { name: 'Azulino', hex: '#0052B4' },
      { name: 'Acero', hex: '#4B819D' },
      { name: 'Verde Olivo', hex: '#7D9E5B' },
      { name: 'Verde Cemento', hex: '#8FB49B' },
      { name: 'Vino', hex: '#801518' }
    ],
    refCode: 'REF: KEYSI-CORTO',
    isFeatured: true,
  },
  {
    id: 'thais-corto',
    name: 'Thais',
    price: 185.00,
    currency: 'PEN',
    category: 'Vestidos cortos',
    tag: 'Vestidos Cortos',
    image: '/gallery/thais-corto1.webp',
    images: [
      '/gallery/thais-corto1.webp',
      '/gallery/thais-corto2.webp'
    ],
    altText: 'Vestido corto Thais en Scuba o Katania',
    description: 'Elegante vestido corto confeccionado en tela Scuba o Katania con acabado elegante. Cuenta con cierre en la parte posterior.',
    availableSizes: ['S', 'M'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: THAIS-CORTO',
    isFeatured: true,
  },
  {
    id: 'mayte-corto',
    name: 'Mayte',
    price: 255.00,
    currency: 'PEN',
    category: 'Vestidos cortos',
    tag: 'Vestidos Cortos',
    image: '/gallery/mayte-corto1.webp',
    images: [
      '/gallery/mayte-corto1.webp',
      '/gallery/mayte-corto2.webp'
    ],
    altText: 'Vestido corto Mayte en Piel de Ángel y Lentejuelas',
    description: 'Elegante vestido corto confeccionado en piel de ángel con detalle de lentejuelas en la parte del busto. Cuenta con corset ajustable en la parte posterior.',
    availableSizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Perla', hex: '#FFFFFF' },
      { name: 'Nude', hex: '#FEF3D6' },
      { name: 'Rosa Nude', hex: '#FCEBE6' },
      { name: 'Lila', hex: '#C29FD7' },
      { name: 'Palo Rosa', hex: '#FFAEC9' },
      { name: 'Celeste', hex: '#8FBCE8' },
      { name: 'Verde Olivo', hex: '#9BB28D' },
      { name: 'Acero', hex: '#4B819D' },
      { name: 'Azulino', hex: '#0031B8' },
      { name: 'Vino', hex: '#BD1C22' }
    ],
    refCode: 'REF: MAYTE-CORTO',
    isFeatured: true,
  },
  {
    id: 'lesli-corto',
    name: 'Lesli',
    price: 265.00,
    currency: 'PEN',
    category: 'Vestidos cortos',
    tag: 'Vestidos Cortos',
    image: '/gallery/lesli-corto1.webp',
    images: [
      '/gallery/lesli-corto1.webp',
      '/gallery/lesli-corto2.webp'
    ],
    altText: 'Vestido corto Lesli en Encaje y Tull Mesh Escarchado',
    description: 'Elegante vestido corto confeccionado con encaje en la parte del busto y falda de tull mesh escarchado. Cuenta con corset ajustable en la parte posterior.',
    availableSizes: ['XS', 'S', 'M'],
    colors: [
      { name: 'Celeste', hex: '#8FBCE8' },
      { name: 'Rosa Nude', hex: '#FCEBE6' },
      { name: 'Nude', hex: '#FEF3D6' },
      { name: 'Palo Rosa', hex: '#E07EB3' },
      { name: 'Lila', hex: '#C29FD7' },
      { name: 'Perla', hex: '#FFFFFF' },
      { name: 'Azulino', hex: '#0052B4' },
      { name: 'Acero', hex: '#4B819D' },
      { name: 'Verde Olivo', hex: '#7D9E5B' },
      { name: 'Verde Cemento', hex: '#8FB49B' },
      { name: 'Vino', hex: '#801518' }
    ],
    refCode: 'REF: LESLI-CORTO',
    isFeatured: true,
  },
  {
    id: 'amarilis-corto',
    name: 'Amarilis',
    price: 225.00,
    currency: 'PEN',
    category: 'Vestidos cortos',
    tag: 'Vestidos Cortos',
    image: '/gallery/amarilis-corto1.webp',
    images: [
      '/gallery/amarilis-corto1.webp'
    ],
    altText: 'Vestido corto Amarilis en polystresh con glitter y brillos',
    description: 'Elegante vestido corto confeccionado con forro interno de polystresh y exterior decorado con glitter y brillos. Cuenta con corset en la parte posterior para un ajuste perfecto.',
    availableSizes: ['S', 'M'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: AMARILIS-CORTO',
    isFeatured: true,
  },
  {
    id: 'carla-corto',
    name: 'Carla',
    price: 225.00,
    currency: 'PEN',
    category: 'Vestidos cortos',
    tag: 'Vestidos Cortos',
    image: '/gallery/carla-corto1.webp',
    images: [
      '/gallery/carla-corto1.webp',
      '/gallery/carla-corto2.webp'
    ],
    altText: 'Vestido corto Carla confeccionado en lentejuelas',
    description: 'Elegante vestido corto confeccionado totalmente en lentejuelas. Diseñado con corset en la parte posterior para un ajuste perfecto.',
    availableSizes: ['S', 'M'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: CARLA-CORTO',
    isFeatured: true,
  },
  {
    id: 'malu-corto',
    name: 'Malu',
    price: 185.00,
    currency: 'PEN',
    category: 'Vestidos cortos',
    tag: 'Vestidos Cortos',
    image: '/gallery/malu-corto1.webp',
    images: [
      '/gallery/malu-corto1.webp',
      '/gallery/malu-corto2.webp'
    ],
    altText: 'Vestido corto Malu en Satin',
    description: 'Elegante vestido corto confeccionado en tela Satin. Cuenta con corset en la parte posterior.',
    availableSizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: MALU-CORTO',
    isFeatured: true,
  },
  {
    id: 'lia-corto',
    name: 'Lia',
    price: 185.00,
    currency: 'PEN',
    category: 'Vestidos cortos',
    tag: 'Vestidos Cortos',
    image: '/gallery/lia-corto1.webp',
    images: [
      '/gallery/lia-corto1.webp',
    ],
    altText: 'Vestido corto Lia confeccionado en satin',
    description: 'Elegante vestido corto confeccionado en tela satin. Diseñado con corset en la parte posterior para un ajuste perfecto.',
    availableSizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: LIA-CORTO',
    isFeatured: true,
  },
  {
    id: 'bruna-corto',
    name: 'Bruna',
    price: 245.00,
    currency: 'PEN',
    category: 'Vestidos cortos',
    tag: 'Vestidos Cortos',
    image: '/gallery/bruna-corto1.webp',
    images: [
      '/gallery/bruna-corto1.webp',
      '/gallery/bruna-corto2.webp'
    ],
    altText: 'Vestido corto Bruna en glitter con acabado elegante',
    description: 'Elegante vestido corto confeccionado en glitter con acabado sofisticado. Diseñado con corset en la parte posterior para un ajuste perfecto.',
    availableSizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: BRUNA-CORTO',
    isFeatured: true,
  },
  {
    id: 'abril-corto',
    name: 'Abril',
    price: 185.00,
    currency: 'PEN',
    category: 'Vestidos cortos',
    tag: 'Vestidos Cortos',
    image: '/gallery/abril-corto1.webp',
    images: [
      '/gallery/abril-corto1.webp',
      '/gallery/abril-corto2.webp'
    ],
    altText: 'Vestido corto Abril en satin Sara con acabado elegante',
    description: 'Elegante vestido corto diseñado en satin Sara con acabado refinado. Cuenta con corset en la parte posterior para un ajuste perfecto.',
    availableSizes: ['S', 'M'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: ABRIL-CORTO',
    isFeatured: true,
  },
  {
    id: 'sheyla-corto',
    name: 'Sheyla',
    price: 185.00,
    currency: 'PEN',
    category: 'Vestidos cortos',
    tag: 'Vestidos Cortos',
    image: '/gallery/sheyla-corto1.webp',
    images: [
      '/gallery/sheyla-corto1.webp',
      '/gallery/sheyla-corto2.webp'
    ],
    altText: 'Vestido corto Sheyla en satin Sara con acabado elegante',
    description: 'Elegante vestido corto diseñado en satin Sara con acabado refinado. Cuenta con corset en la parte posterior para un ajuste perfecto.',
    availableSizes: ['S', 'M'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: SHEYLA-CORTO',
    isFeatured: true,
  },
  {
    id: 'elia-fiesta',
    name: 'Elia',
    price: 385.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/elia-fiesta1.webp',
    images: [
      '/gallery/elia-fiesta1.webp'
    ],
    altText: 'Vestido Elia con satin interno y glitter con brillos',
    description: 'Elegante vestido diseñado en satin internamente y exterior con glitter y brillos. Cuenta con corset en la parte posterior para un ajuste perfecto.',
    availableSizes: ['S', 'M'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: ELIA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'eliana-fiesta',
    name: 'Eliana',
    price: 385.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/eliana-fiesta1.webp',
    images: [
      '/gallery/eliana-fiesta1.webp',
      '/gallery/eliana-fiesta2.webp'
    ],
    altText: 'Vestido Eliana con satin interno y glitter con brillos',
    description: 'Elegante vestido diseñado en satin internamente y exterior con glitter y brillos. Cuenta con corset en la parte posterior para un ajuste perfecto.',
    availableSizes: ['S', 'M'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: ELIANA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'giorgina-fiesta',
    name: 'Giorgina',
    price: 385.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/giorgina-fiesta1.webp',
    images: [
      '/gallery/giorgina-fiesta1.webp',
      '/gallery/giorgina-fiesta2.webp'
    ],
    altText: 'Vestido Giorgina con satin interno y glitter con brillos',
    description: 'Elegante vestido diseñado en satin internamente y exterior con glitter y brillos. Cuenta con corset en la parte posterior para un ajuste perfecto.',
    availableSizes: ['S', 'M'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: GIORGINA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'libia-fiesta',
    name: 'Libia',
    price: 285.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/libia-fiesta1.webp',
    images: [
      '/gallery/libia-fiesta1.webp'
    ],
    altText: 'Vestido Libia en Escuba con glitter en el busto',
    description: 'Elegante vestido confeccionado en tela Escuba con detalles de glitter en la parte del busto. Diseñado con corset en la parte posterior.',
    availableSizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: LIBIA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'adara-fiesta',
    name: 'Adara',
    price: 385.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/Adara-fiesta1.webp',
    images: [
      '/gallery/Adara-fiesta1.webp',
      '/gallery/Adara-fiesta2.webp'
    ],
    altText: 'Vestido Adara en Satin y Glitter con brillos',
    description: 'Elegante vestido confeccionado con forro interno de Satin y capa externa de glitter con brillos. Diseñado con corset en la parte posterior.',
    availableSizes: ['S', 'M'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: ADARA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'kenya-fiesta',
    name: 'Kenya',
    price: 265.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/kenya-fiesta1.webp',
    images: [
      '/gallery/kenya-fiesta1.webp',
      '/gallery/kenya-fiesta2.webp'
    ],
    altText: 'Vestido Kenya en Satin Sara',
    description: 'Elegante vestido confeccionado en tela Satin Sara con acabado elegante. Diseñado con corset en la parte posterior.',
    availableSizes: ['S', 'M'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: KENYA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'katia-fiesta',
    name: 'Katia',
    price: 285.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/Katia-fiesta1.webp',
    images: [
      '/gallery/Katia-fiesta1.webp',
      '/gallery/Katia-fiesta2.webp'
    ],
    altText: 'Vestido Katia en Escuba con glitter en el busto',
    description: 'Elegante vestido confeccionado en tela Escuba con detalles de glitter en la parte del busto. Diseñado con corset en la parte posterior.',
    availableSizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: KATIA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'julisa-fiesta',
    name: 'Julisa',
    price: 285.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/Julisa-fiesta1.webp',
    images: [
      '/gallery/Julisa-fiesta1.webp',
      '/gallery/Julisa-fiesta2.webp'
    ],
    altText: 'Vestido Julisa en Satin',
    description: 'Elegante vestido confeccionado en tela Satin. Diseñado con corset en la parte posterior.',
    availableSizes: ['S', 'M'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: JULISA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'lariza-fiesta',
    name: 'Lariza',
    price: 275.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/Lariza-fiesta1.webp',
    images: [
      '/gallery/Lariza-fiesta1.webp',
    ],
    altText: 'Vestido Lariza en Satin',
    description: 'Elegante vestido confeccionado en tela Satin. Diseñado con corset en la parte posterior.',
    availableSizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Celeste', hex: '#8ECAE6' },
      { name: 'Negro', hex: '#1B1B1B' },
      { name: 'Verde esmeralda', hex: '#1B4332' },
      { name: 'Verde olivo', hex: '#556B2F' },
      { name: 'Azul marino', hex: '#0B2545' },
      { name: 'Plateado', hex: '#C0C0C0' },
      { name: 'Rosa pálido', hex: '#E8D5C4' },
      { name: 'Azul acero', hex: '#4682B4' },
      { name: 'Champán', hex: '#E5C158' },
      { name: 'Dorado', hex: '#D4AF37' },
      { name: 'Terracota / Rojo óxido', hex: '#B83B26' },
      { name: 'Vino / Guinda', hex: '#722F37' },
      { name: 'Azul rey', hex: '#4169E1' }
    ],
    refCode: 'REF: LARIZA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'carmela-fiesta',
    name: 'Carmela',
    price: 255.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/Carmela-fiesta1.webp',
    images: [
      '/gallery/Carmela-fiesta1.webp',
      '/gallery/Carmela-fiesta2.webp'
    ],
    altText: 'Vestido Carmela en Satin con cierre posterior',
    description: 'Elegante vestido confeccionado en tela Satin. Diseñado sin corset, con cierre en la parte posterior.',
    availableSizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: CARMELA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'martina-fiesta',
    name: 'Martina',
    price: 235.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/Martina-fiesta1.webp',
    images: [
      '/gallery/Martina-fiesta1.webp',
      '/gallery/Martina-fiesta2.webp'
    ],
    altText: 'Vestido Martina en Satin con cierre posterior',
    description: 'Elegante vestido confeccionado en tela Satin. Diseñado sin corset, con cierre en la parte posterior.',
    availableSizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: MARTINA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'sofia-fiesta',
    name: 'Sofia',
    price: 265.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/Sofia-fiesta1.webp',
    images: [
      '/gallery/Sofia-fiesta1.webp',
      '/gallery/Sofia-fiesta2.webp'
    ],
    altText: 'Vestido Sofia en Satin',
    description: 'Elegante vestido confeccionado en tela Satin. Diseñado con corset en la parte posterior.',
    availableSizes: ['S', 'M'],
    colors: [
      { name: 'Azul marino', hex: '#0B2545' },
      { name: 'Vino / Guinda', hex: '#722F37' },
      { name: 'Champán', hex: '#E5C158' },
      { name: 'Perla / Rosa pálido', hex: '#E8D5C4' },
      { name: 'Magenta / Fucsia', hex: '#9B1B52' },
      { name: 'Terracota / Rojo óxido', hex: '#B83B26' },
      { name: 'Negro', hex: '#1B1B1B' },
      { name: 'Azul rey', hex: '#4169E1' },
      { name: 'Azul acero / Celeste', hex: '#4682B4' },
      { name: 'Verde esmeralda', hex: '#1B4332' }
    ],
    refCode: 'REF: SOFIA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'helena-fiesta',
    name: 'Helena',
    price: 275.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/Helena-fiesta1.webp',
    images: [
      '/gallery/Helena-fiesta1.webp',
      '/gallery/Helena-fiesta2.webp'
    ],
    altText: 'Vestido Helena en Satin',
    description: 'Elegante vestido confeccionado en tela Satin. Diseñado con corset en la parte posterior.',
    availableSizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: HELENA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'dana-fiesta',
    name: 'Dana',
    price: 245.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/Dana-fiesta1.webp',
    images: [
      '/gallery/Dana-fiesta1.webp',
      '/gallery/Dana-fiesta2.webp'
    ],
    altText: 'Vestido Dana en Satin con cierre posterior',
    description: 'Elegante vestido confeccionado en tela Satin. Diseñado sin corset, con cierre en la parte posterior.',
    availableSizes: ['S', 'M'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: DANA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'clarita-fiesta',
    name: 'Clarita',
    price: 265.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/Clarita-fiesta1.webp',
    images: [
      '/gallery/Clarita-fiesta1.webp'
    ],
    altText: 'Vestido Clarita en gasa con tul',
    description: 'Elegante vestido confeccionado en gasa con tul. Diseñado con corset cerrado en la parte posterior.',
    availableSizes: ['S', 'M'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: CLARITA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'hana-fiesta',
    name: 'Hana',
    price: 265.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/Hana-fiesta1.webp',
    images: [
      '/gallery/Hana-fiesta1.webp',
      '/gallery/Hana-fiesta2.webp'
    ],
    altText: 'Vestido Hana en Scuba con tul y glitter',
    description: 'Elegante vestido confeccionado en Scuba con tul y detalles de glitter. Diseñado con corset en la parte posterior.',
    availableSizes: ['S', 'M'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: HANA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'fatima-fiesta',
    name: 'Fatima',
    price: 265.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/Fatima-fiesta1.webp',
    images: [
      '/gallery/Fatima-fiesta1.webp',
      '/gallery/Fatima-fiesta2.webp'
    ],
    altText: 'Vestido Fatima en Scuba con tul y glitter',
    description: 'Elegante vestido confeccionado en Scuba con tul y detalles de glitter. Diseñado con corset en la parte posterior.',
    availableSizes: ['S', 'M'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: FATIMA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'calista-fiesta',
    name: 'Calista',
    price: 265.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/Calista-fiesta1.webp',
    images: [
      '/gallery/Calista-fiesta1.webp',
      '/gallery/Calista-fiesta2.webp'
    ],
    altText: 'Vestido Calista en Scuba con tul y glitter',
    description: 'Elegante vestido confeccionado en Scuba con tul y detalles de glitter. Diseñado con corset en la parte posterior.',
    availableSizes: ['S', 'M'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: CALISTA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'andrea-fiesta',
    name: 'Andrea',
    price: 275.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/andrea-fiesta1.webp',
    images: [
      '/gallery/andrea-fiesta1.webp',
      '/gallery/andrea-fiesta2.webp'
    ],
    altText: 'Vestido Andrea en Scuba con tul y glitter',
    description: 'Elegante vestido confeccionado en Scuba con tul y detalles de glitter. Diseñado con corset en la parte posterior.',
    availableSizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: ANDREA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'dafnu-fiesta',
    name: 'Dafnu',
    price: 225.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/Dafnu-fiesta1.webp',
    images: [
      '/gallery/Dafnu-fiesta1.webp',
      '/gallery/Dafnu-fiesta2.webp'
    ],
    altText: 'Vestido Dafnu en Scuba escarchada',
    description: 'Elegante vestido confeccionado en Scuba escarchada, diseñado sin corset en la parte posterior.',
    availableSizes: ['M', 'L', 'XL'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: DAFNU-FIESTA',
    isFeatured: true,
  },
  {
    id: 'daila-fiesta',
    name: 'Daila',
    price: 225.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/Daila-fiesta1.webp',
    images: [
      '/gallery/Daila-fiesta1.webp'
    ],
    altText: 'Vestido Daila en Scuba escarchada',
    description: 'Elegante vestido confeccionado en lentejuelas y piel de ángel, diseñado para brindar elegancia y comodidad.',
    availableSizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: DAILA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'ofelya-fiesta',
    name: 'Ofelya',
    price: 235.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/Ofelya-fiesta1.webp',
    images: [
      '/gallery/Ofelya-fiesta1.webp'
    ],
    altText: 'Vestido Ofelya en Satin con cierre posterior',
    description: 'Elegante vestido confeccionado en Satin. Diseñado sin corset, con cierre en la parte posterior.',
    availableSizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: OFELYA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'ayumi-fiesta',
    name: 'Ayumi',
    price: 285.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/ayumi-fiesta3.webp',
    images: [
      '/gallery/ayumi-fiesta3.webp',
      '/gallery/ayumi-fiesta1.webp',
      '/gallery/ayumi-fiesta2.webp'
    ],
    altText: 'Vestido Ayumi en Scuba brillos y lentejuelas con corset posterior',
    description: 'Elegante vestido confeccionado en Scuba brillos y lentejuelas con pedrería bordada a mano en el busto. Diseñado con corset ajustable en la parte posterior.',
    availableSizes: ['S', 'M'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: AYUMI-FIESTA',
    isFeatured: true,
  },
  {
    id: 'alexa-fiesta',
    name: 'Alexa',
    price: 255.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/Alexa-fiesta1.webp',
    images: [
      '/gallery/Alexa-fiesta1.webp',
      '/gallery/Alexa-fiesta2.webp'
    ],
    altText: 'Vestido Alexa en Licra americana con copas y cierre posterior',
    description: 'Elegante vestido confeccionado en licra americana. Diseñado con copas integradas y cierre en la parte posterior (sin corset).',
    availableSizes: ['Standard'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: ALEXA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'dion-fiesta',
    name: 'Dion',
    price: 255.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/Dion-fiesta1.webp',
    images: [
      '/gallery/Dion-fiesta1.webp',
      '/gallery/Dion-fiesta2.webp'
    ],
    altText: 'Vestido Dion en Satin',
    description: 'Elegante vestido confeccionado en tela Satin. Diseñado con corset en la parte posterior.',
    availableSizes: ['S', 'M'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: DION-FIESTA',
    isFeatured: true,
  },
  {
    id: 'julieta-fiesta',
    name: 'Julieta',
    price: 235.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/Julieta-fiesta1.webp',
    images: [
      '/gallery/Julieta-fiesta1.webp',
      '/gallery/Julieta-fiesta2.webp'
    ],
    altText: 'Vestido Julieta en Satin con cierre posterior',
    description: 'Elegante vestido confeccionado en tela Satin. Diseñado sin corset, con cierre en la parte posterior.',
    availableSizes: ['S', 'M'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: JULIETA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'velma-fiesta',
    name: 'Velma',
    price: 275.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/velma-fiesta1.webp',
    images: [
      '/gallery/velma-fiesta1.webp',
      '/gallery/velma-fiesta2.webp'
    ],
    altText: 'Vestido Velma en Scuba escarchada con estola y capa',
    description: 'Elegante vestido confeccionado en Scuba escarchada. Incluye estola y capa, y está diseñado sin corset en la parte posterior.',
    availableSizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: VELMA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'fabiana-fiesta',
    name: 'Fabiana',
    price: 285.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/fabiana-fiesta1.webp',
    images: [
      '/gallery/fabiana-fiesta1.webp',
    ],
    altText: 'Vestido Fabiana en tul brillo',
    description: 'Elegante vestido confeccionado en tul brillo. Diseñado con corset en la parte posterior.',
    availableSizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: FABIANA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'aitana-fiesta',
    name: 'Aitana',
    price: 225.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    image: '/gallery/aitana-fiesta1.webp',
    images: [
      '/gallery/aitana-fiesta1.webp'
    ],
    altText: 'Vestido Aitana en tela scuba con tul y glitter',
    description: 'Elegante vestido confeccionado en tela scuba combinada con tul y glitter. Diseñado con corset en la parte posterior para un ajuste estilizado.',
    availableSizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: AITANA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'yasmin-fiesta',
    name: 'Yasmin',
    price: 265.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/Yasmin-fiesta1.webp',
    images: [
      '/gallery/Yasmin-fiesta1.webp',
      '/gallery/Yasmin-fiesta2.webp'
    ],
    altText: 'Vestido Yasmin en scuba con tul y glitter',
    description: 'Elegante vestido confeccionado en scuba con tul y glitter. Diseñado con corset en la parte posterior.',
    availableSizes: ['S', 'M'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: YASMIN-FIESTA',
    isFeatured: true,
  },
  {
    id: 'soraya-fiesta',
    name: 'Soraya',
    price: 275.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/Soraya-fiesta1.webp',
    images: [
      '/gallery/Soraya-fiesta1.webp',
      '/gallery/Soraya-fiesta2.webp'
    ],
    altText: 'Vestido Soraya en scuba con tul y glitter',
    description: 'Elegante vestido confeccionado en scuba con tul y glitter. Diseñado con corset en la parte posterior.',
    availableSizes: ['S', 'M'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: SORAYA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'talia-fiesta',
    name: 'Talia',
    price: 255.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/Talia-fiesta1.webp',
    images: [
      '/gallery/Talia-fiesta1.webp',
      '/gallery/Talia-fiesta2.webp'
    ],
    altText: 'Vestido Talia en Satin Zara y tul con brucela',
    description: 'Elegante vestido confeccionado en Satin Zara y tul con brucela. Diseñado con corset en la parte posterior.',
    availableSizes: ['S', 'M'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: TALIA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'tania-fiesta',
    name: 'Tania',
    price: 325.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/Tania-fiesta1.webp',
    images: [
      '/gallery/Tania-fiesta1.webp',
      '/gallery/Tania-fiesta2.webp'
    ],
    altText: 'Vestido Tania en Satin Zara',
    description: 'Elegante vestido confeccionado en Satin Zara. Diseñado con corset en la parte posterior.',
    availableSizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: TANIA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'velman-fiesta',
    name: 'Velman',
    price: 325.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/velman-fiesta1.webp',
    images: [
      '/gallery/velman-fiesta1.webp'
    ],
    altText: 'Vestido Velman en Venecia',
    description: 'Elegante vestido confeccionado en tela Venecia. Diseño multiposición con varias formas de usar y sin corset.',
    availableSizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: VELMAN-FIESTA',
    isFeatured: true,
  },
  {
    id: 'nelida-fiesta',
    name: 'Nelida',
    price: 235.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/Nelida-fiesta1.webp',
    images: [
      '/gallery/Nelida-fiesta1.webp',
      '/gallery/Nelida-fiesta2.webp'
    ],
    altText: 'Vestido Nelida en Satin y encaje en el busto',
    description: 'Elegante vestido confeccionado en Satin con encaje en la parte del busto. Diseñado con corset en la parte posterior.',
    availableSizes: ['S', 'M'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: NELIDA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'teresa-fiesta',
    name: 'Teresa',
    price: 255.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/Teresa-fiesta1.webp',
    images: [
      '/gallery/Teresa-fiesta1.webp',
      '/gallery/Teresa-fiesta2.webp'
    ],
    altText: 'Vestido Teresa en Satin',
    description: 'Elegante vestido confeccionado en Satin. Diseñado con corset en la parte posterior.',
    availableSizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: TERESA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'samira-fiesta',
    name: 'Samira',
    price: 265.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/Samira-fiesta1.webp',
    images: [
      '/gallery/Samira-fiesta1.webp',
      '/gallery/Samira-fiesta2.webp'
    ],
    altText: 'Vestido Samira en scuba con tul y glitter',
    description: 'Elegante vestido confeccionado en scuba con tul y glitter. Diseñado con corset en la parte posterior.',
    availableSizes: ['S', 'M'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: SAMIRA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'silvana-fiesta',
    name: 'Silvana',
    price: 285.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/Silvana-fiesta1.webp',
    images: [
      '/gallery/Silvana-fiesta1.webp',
      '/gallery/Silvana-fiesta2.webp'
    ],
    altText: 'Vestido Silvana en Satin Zara',
    description: 'Elegante vestido confeccionado en Satin Zara. Diseñado con corset en la parte posterior.',
    availableSizes: ['S', 'M'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: SILVANA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'selma-fiesta',
    name: 'Selma',
    price: 255.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/Selma-fiesta1.webp',
    images: [
      '/gallery/Selma-fiesta1.webp'
    ],
    altText: 'Vestido Selma en Satin Zara',
    description: 'Elegante vestido confeccionado en Satin Zara. Diseñado con corset en la parte posterior.',
    availableSizes: ['S', 'M'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: SELMA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'salma-fiesta',
    name: 'Salma',
    price: 255.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/Salma-fiesta1.webp',
    images: [
      '/gallery/Salma-fiesta1.webp',
      '/gallery/Salma-fiesta2.webp'
    ],
    altText: 'Vestido Salma en satin nacarado',
    description: 'Elegante vestido confeccionado en satin nacarado. Diseñado con corset en la parte posterior.',
    availableSizes: ['S', 'M'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: SALMA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'saida-fiesta',
    name: 'Saida',
    price: 255.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/Saida-fiesta1.webp',
    images: [
      '/gallery/Saida-fiesta1.webp',
      '/gallery/Saida-fiesta2.webp'
    ],
    altText: 'Vestido Saida en satin nacarado',
    description: 'Elegante vestido confeccionado en satin nacarado. Diseñado con corset en la parte posterior.',
    availableSizes: ['S', 'M'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: SAIDA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'orian-fiesta',
    name: 'Orian',
    price: 235.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/orian-fiesta1.webp',
    images: [
      '/gallery/orian-fiesta1.webp',
      '/gallery/orian-fiesta2.webp'
    ],
    altText: 'Vestido Orian en scuba con brillo',
    description: 'Elegante vestido confeccionado en scuba con brillo. Diseñado con corset en la parte posterior.',
    availableSizes: ['S', 'M'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: ORIAN-FIESTA',
    isFeatured: true,
  },
  {
    id: 'aina-fiesta',
    name: 'Aina',
    price: 275.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    image: '/gallery/aina-fiesta1.webp',
    images: [
      '/gallery/aina-fiesta1.webp',
      '/gallery/aina-fiesta3.webp'
    ],
    altText: 'Vestido Aina en tela scuba con brillos y glitter',
    description: 'Elegante vestido confeccionado en tela scuba combinada con brillos y glitter. Diseñado con corset en la parte posterior para un ajuste estilizado.',
    availableSizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: AINA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'sabrina-fiesta',
    name: 'Sabrina',
    price: 255.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/Sabrina-fiesta1.webp',
    images: [
      '/gallery/Sabrina-fiesta1.webp',
      '/gallery/Sabrina-fiesta2.webp'
    ],
    altText: 'Vestido Sabrina en satin nacarado',
    description: 'Elegante vestido confeccionado en satin nacarado. Diseñado con corset en la parte posterior.',
    availableSizes: ['S', 'M'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: SABRINA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'rosalinda-fiesta',
    name: 'Rosalinda',
    price: 255.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/Rosalinda-fiesta1.webp',
    images: [
      '/gallery/Rosalinda-fiesta1.webp',
      '/gallery/Rosalinda-fiesta2.webp'
    ],
    altText: 'Vestido Rosalinda en satin nacarado',
    description: 'Elegante vestido confeccionado en satin nacarado. Diseñado con corset en la parte posterior.',
    availableSizes: ['S', 'M'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: ROSALINDA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'romina-fiesta',
    name: 'Romina',
    price: 255.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/romina-fiesta1.webp',
    images: [
      '/gallery/romina-fiesta1.webp',
      '/gallery/romina-fiesta2.webp'
    ],
    altText: 'Vestido Romina en satin nacarado',
    description: 'Elegante vestido confeccionado en satin nacarado. Diseñado con corset en la parte posterior.',
    availableSizes: ['S', 'M'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: ROMINA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'ailen-fiesta',
    name: 'Ailen',
    price: 255.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    image: '/gallery/ailen-fiesta1.webp',
    images: [
      '/gallery/ailen-fiesta1.webp'
    ],
    altText: 'Vestido Ailén en tela scuba con tul y glitter',
    description: 'Elegante vestido confeccionado en tela scuba combinada con tul y glitter. Diseñado con corset en la parte posterior para un ajuste estilizado e impecable.',
    availableSizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: AILEN-FIESTA',
    isFeatured: true,
  },
  {
    id: 'afra-fiesta',
    name: 'Afra',
    price: 265.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/afra-fiesta1.webp',
    images: [
      '/gallery/afra-fiesta1.webp',
      '/gallery/afra-fiesta3.webp'
    ],
    altText: 'Vestido Afra fiesta y gala',
    description: 'Elegante vestido de fiesta y gala confeccionado con finos acabados y corset en la parte posterior.',
    availableSizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: AFRA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'ambar-fiesta',
    name: 'Ámbar',
    price: 265.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    image: '/gallery/ambar-fiesta1.webp',
    images: [
      '/gallery/ambar-fiesta1.webp',
      '/gallery/ambar-fiesta2.webp'
    ],
    altText: 'Vestido Ámbar en tela scuba brillos',
    description: 'Elegante vestido confeccionado en tela scuba brillos. Diseñado con corset en la parte posterior para un ajuste estilizado.',
    availableSizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: AMBAR-FIESTA',
    isFeatured: true,
  },
  {
    id: 'amira-fiesta',
    name: 'Amira',
    price: 265.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    image: '/gallery/amira-fiesta1.webp',
    images: [
      '/gallery/amira-fiesta1.webp',
      '/gallery/amira-fiesta2.webp'
    ],
    altText: 'Vestido Amira en tela scuba con brillos',
    description: 'Elegante vestido confeccionado en tela scuba combinada con brillos. Diseñado con corset en la parte posterior para un ajuste estilizado.',
    availableSizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: AMIRA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'belma-fiesta',
    name: 'Belma',
    price: 275.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    image: '/gallery/belma-fiesta1.webp',
    images: [
      '/gallery/belma-fiesta1.webp',
      '/gallery/belma-fiesta2.webp'
    ],
    altText: 'Vestido Belma en tela scuba brillos',
    description: 'Elegante vestido confeccionado en tela scuba brillos. Diseñado con corset en la parte posterior para un ajuste estilizado.',
    availableSizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: BELMA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'brisa-fiesta',
    name: 'Brisa',
    price: 275.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    image: '/gallery/brisa-fiesta1.webp',
    images: [
      '/gallery/brisa-fiesta1.webp'
    ],
    altText: 'Vestido Brisa en satín nacarado con estola',
    description: 'Elegante vestido confeccionado en satín nacarado, incluye estola en el cuello. Diseñado con corset cerrado en la parte posterior para un ajuste estilizado.',
    availableSizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: BRISA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'cala-fiesta',
    name: 'Cala',
    price: 275.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    image: '/gallery/cala-fiesta1.webp',
    images: [
      '/gallery/cala-fiesta1.webp'
    ],
    altText: 'Vestido Cala en satín nacarado con estola',
    description: 'Elegante vestido confeccionado en satín nacarado, incluye estola en el cuello. Diseñado con corset cerrado en la parte posterior para un ajuste estilizado.',
    availableSizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: CALA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'brenda-fiesta',
    name: 'Brenda',
    price: 325.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    image: '/gallery/brenda-fiesta1.webp',
    images: [
      '/gallery/brenda-fiesta1.webp',
      '/gallery/brenda-fiesta2.webp'
    ],
    altText: 'Vestido Brenda en tul con brillos',
    description: 'Elegante vestido confeccionado en tul con brillos. Diseñado con corset en la parte posterior para un ajuste estilizado.',
    availableSizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: BRENDA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'aixa-fiesta',
    name: 'Aixa',
    price: 265.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    image: '/gallery/aixa-fiesta1.webp',
    images: [
      '/gallery/aixa-fiesta1.webp',
      '/gallery/aixa-fiesta2.webp'
    ],
    altText: 'Vestido Aixa con tul power',
    description: 'Elegante vestido confeccionado en tul power. Diseñado con corset en la parte posterior para un ajuste estilizado.',
    availableSizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: AIXA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'cloe-fiesta',
    name: 'Cloe',
    price: 275.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    image: '/gallery/cloe-fiesta1.webp',
    images: [
      '/gallery/cloe-fiesta1.webp'
    ],
    altText: 'Vestido Cloe en satín nacarado con estola',
    description: 'Elegante vestido confeccionado en satín nacarado, incluye estola en el cuello. Diseñado con corset en la parte posterior para un ajuste estilizado.',
    availableSizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: CLOE-FIESTA',
    isFeatured: true,
  },
  {
    id: 'daira-fiesta',
    name: 'Daira',
    price: 275.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    image: '/gallery/daira-fiesta1.webp',
    images: [
      '/gallery/daira-fiesta1.webp'
    ],
    altText: 'Vestido Daira en satín nacarado con estola',
    description: 'Elegante vestido confeccionado en satín nacarado, incluye estola en el cuello. Diseñado con corset en la parte posterior para un ajuste estilizado.',
    availableSizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: DAIRA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'danae-fiesta',
    name: 'Danae',
    price: 285.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    image: '/gallery/danae-fiesta1.webp',
    images: [
      '/gallery/danae-fiesta1.webp',
      '/gallery/danae-fiesta2.webp'
    ],
    altText: 'Vestido Danae en tela scuba con gliter',
    description: 'Elegante vestido confeccionado en tela scuba con gliter. Diseñado con corset cerrado en la parte posterior para un ajuste estilizado.',
    availableSizes: ['S', 'M'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: DANAE-FIESTA',
    isFeatured: true,
  },
  {
    id: 'dafne-fiesta',
    name: 'Dafne',
    price: 285.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    image: '/gallery/dafne-fiesta1.webp',
    images: [
      '/gallery/dafne-fiesta1.webp',
      '/gallery/dafne-fiesta2.webp',
      '/gallery/dafne-fiesta3.webp'
    ],
    altText: 'Vestido Dafne en tela scuba con gliter',
    description: 'Elegante vestido confeccionado en tela scuba con gliter. Diseñado con corset cerrado en la parte posterior para un ajuste estilizado.',
    availableSizes: ['S', 'M'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: DAFNE-FIESTA',
    isFeatured: true,
  },
  {
    id: 'damaris-fiesta',
    name: 'Damaris',
    price: 275.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    image: '/gallery/damaris-fiesta1.webp',
    images: [
      '/gallery/damaris-fiesta1.webp',
      '/gallery/damaris-fiesta2.webp'
    ],
    altText: 'Vestido Damaris en satín con lentejuelas en el pecho',
    description: 'Elegante vestido confeccionado en satín con detalle de lentejuelas en el pecho. Diseñado con corset cerrado en la parte posterior para un ajuste estilizado.',
    availableSizes: ['S', 'M'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: DAMARIS-FIESTA',
    isFeatured: true,
  },
  {
    id: 'dunia-fiesta',
    name: 'Dunia',
    price: 255.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    image: '/gallery/dunia-fiesta1.webp',
    images: [
      '/gallery/dunia-fiesta1.webp',
      '/gallery/dunia-fiesta2.webp'
    ],
    altText: 'Vestido Dunia en tela scuba con brillos',
    description: 'Elegante vestido confeccionado en tela scuba con brillos. Diseñado con corset cerrado en la parte posterior para un ajuste estilizado.',
    availableSizes: ['S', 'M'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: DUNIA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'elda-fiesta',
    name: 'Elda',
    price: 285.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    image: '/gallery/elda-fiesta1.webp',
    images: [
      '/gallery/elda-fiesta1.webp',
      '/gallery/elda-fiesta2.webp',
      '/gallery/elda-fiesta3.webp',
      '/gallery/elda-fiesta4.webp',
      '/gallery/elda-fiesta5.webp'
    ],
    altText: 'Vestido Elda de dos piezas en tela scuba con brillos',
    description: 'Elegante conjunto de dos piezas confeccionado en tela scuba con brillos. Diseñado con corset cerrado en la parte posterior para un ajuste estilizado.',
    availableSizes: ['S', 'M'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: ELDA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'evania-fiesta',
    name: 'Evania',
    price: 325.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    image: '/gallery/evania-fiesta1.webp',
    images: [
      '/gallery/evania-fiesta1.webp',
      '/gallery/evania-fiesta2.webp',
      '/gallery/evania-fiesta3.webp'
    ],
    altText: 'Vestido Evania en seda con forro interno',
    description: 'Elegante vestido confeccionado en seda con forro interno que evita transparencias. Diseñado con cierre lateral para mayor comodidad y un ajuste impecable.',
    availableSizes: ['S', 'M'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: EVANIA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'elma-fiesta',
    name: 'Elma',
    price: 285.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    image: '/gallery/elma-fiesta1.webp',
    images: [
      '/gallery/elma-fiesta1.webp',
      '/gallery/elma-fiesta2.webp',
      '/gallery/elma-fiesta3.webp'
    ],
    altText: 'Vestido Elma en satín sara y lentejuelas',
    description: 'Elegante vestido confeccionado en satín sara combinado con detalles de lentejuelas. Diseñado con corset en la parte posterior para un ajuste estilizado.',
    availableSizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Botella', hex: '#0B3B24' },
      { name: 'Manzana', hex: '#88A763' },
      { name: 'Guinda', hex: '#58111A' },
      { name: 'Azul Marino', hex: '#11182B' },
      { name: 'Acero', hex: '#4682B4' },
      { name: 'Vino', hex: '#721223' },
      { name: 'Celeste', hex: '#87CEEB' },
      { name: 'Palo Rosa', hex: '#D8A1B2' },
      { name: 'Negro', hex: '#111111' },
      { name: 'Beig', hex: '#C5A079' },
      { name: 'Rojo', hex: '#C01525' },
      { name: 'Perla', hex: '#F0EFEA' },
      { name: 'Azulino', hex: '#1034A6' },
      { name: 'Olivo', hex: '#556B2F' }
    ],
    refCode: 'REF: ELMA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'hada-fiesta',
    name: 'Hada',
    price: 285.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    image: '/gallery/hada-fiesta1.webp',
    images: [
      '/gallery/hada-fiesta1.webp',
      '/gallery/hada-fiesta2.webp'
    ],
    altText: 'Vestido Hada en satín sara con corset',
    description: 'Elegante vestido confeccionado en satín sara. Diseñado con corset en la parte posterior para brindar un ajuste cómodo y favorecedor.',
    availableSizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Verde Botella', hex: '#0B3B24' },
      { name: 'Celeste', hex: '#87CEEB' },
      { name: 'Rojo Vino', hex: '#900C3F' },
      { name: 'Acero', hex: '#4682B4' },
      { name: 'Lacre', hex: '#A83232' },
      { name: 'Azul Noche', hex: '#11182B' },
      { name: 'Vino', hex: '#721223' },
      { name: 'Azulino', hex: '#1034A6' },
      { name: 'Olivo', hex: '#6B8E23' }
    ],
    refCode: 'REF: HADA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'indira-fiesta',
    name: 'Indira',
    price: 285.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    image: '/gallery/indira-fiesta1.webp',
    images: [
      '/gallery/indira-fiesta1.webp',
      '/gallery/indira-fiesta2.webp'
    ],
    altText: 'Vestido Indira en satín sara con lentejuelas en el busto',
    description: 'Elegante vestido confeccionado en satín sara con detalle brillante de lentejuelas en el busto. Diseñado con corset en la parte posterior para un ajuste estilizado.',
    availableSizes: ['S', 'M'],
    colors: [
      { name: 'Olivo', hex: '#6B8E23' },
      { name: 'Vino', hex: '#721223' },
      { name: 'Azul Marino', hex: '#11182B' },
      { name: 'Palo Rosa', hex: '#D8A1B2' },
      { name: 'Botella', hex: '#0B3B24' },
      { name: 'Rojo', hex: '#C01525' },
      { name: 'Guinda', hex: '#58111A' },
      { name: 'Azulino', hex: '#1034A6' },
      { name: 'Negro', hex: '#111111' },
      { name: 'Acero', hex: '#4682B4' },
      { name: 'Perla', hex: '#F0EFEA' },
      { name: 'Celeste', hex: '#87CEEB' }
    ],
    refCode: 'REF: INDIRA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'gaelia-fiesta',
    name: 'Gaelia',
    price: 275.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    image: '/gallery/gaelia-fiesta1.webp',
    images: [
      '/gallery/gaelia-fiesta1.webp'
    ],
    altText: 'Vestido Gaelia en satín sara con pedrería',
    description: 'Elegante vestido confeccionado en satín sara con finos detalles de pedrería. Diseñado con corset en la parte posterior para brindar un ajuste cómodo y favorecedor.',
    availableSizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: GAELIA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'gilda-fiesta',
    name: 'Gilda',
    price: 325.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    image: '/gallery/gilda-fiesta1.webp',
    images: [
      '/gallery/gilda-fiesta1.webp',
      '/gallery/gilda-fiesta2.webp'
    ],
    altText: 'Vestido Gilda en satín de forro con brillo y gliter',
    description: 'Elegante vestido confeccionado en satín de forro con acabado de brillo y gliter encima. Diseñado con corset en la parte posterior para un ajuste estilizado.',
    availableSizes: ['S', 'M'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: GILDA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'kaela-fiesta',
    name: 'Kaela',
    price: 285.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    image: '/gallery/kaela-fiesta1.webp',
    images: [
      '/gallery/kaela-fiesta1.webp',
      '/gallery/kaela-fiesta2.webp'
    ],
    altText: 'Vestido Kaela en tela scuba con brillos',
    description: 'Elegante vestido confeccionado en tela scuba con brillos. Diseñado con corset en la parte posterior para brindar un ajuste cómodo y favorecedor.',
    availableSizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: KAELA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'kaira-fiesta',
    name: 'Kaira',
    price: 465.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    image: '/gallery/kaira-fiesta1.webp',
    images: [
      '/gallery/kaira-fiesta1.webp',
      '/gallery/kaira-fiesta2.webp'
    ],
    altText: 'Vestido Kaira en tela tul con corset',
    description: 'Elegante vestido confeccionado en tela tul. Diseñado con corset en la parte posterior para brindar un ajuste cómodo y favorecedor.',
    availableSizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: KAIRA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'kala-fiesta',
    name: 'Kala',
    price: 475.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    image: '/gallery/kala-fiesta1.webp',
    images: [
      '/gallery/kala-fiesta1.webp',
      '/gallery/kala-fiesta2.webp'
    ],
    altText: 'Vestido Kala en gasa americana con corset',
    description: 'Elegante vestido confeccionado en vaporosa gasa americana. Diseñado con corset en la parte posterior para un ajuste cómodo y favorecedor.',
    availableSizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: KALA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'lara-fiesta',
    name: 'Lara',
    price: 585.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    image: '/gallery/Lara-fiesta1.webp',
    images: [
      '/gallery/Lara-fiesta1.webp',
      '/gallery/Lara-fiesta2.webp'
    ],
    altText: 'Vestido Lara en satín de forro con glitter y brillo',
    description: 'Elegante vestido confeccionado con satín de forro en el interior y una deslumbrante capa de glitter con brillo encima. Diseñado con corset en la parte posterior para un ajuste favorecedor.',
    availableSizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: LARA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'maira-fiesta',
    name: 'Maira',
    price: 285.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/maira-fiesta1.webp',
    images: [
      '/gallery/maira-fiesta1.webp',
      '/gallery/maira-fiesta2.webp'
    ],
    altText: 'Vestido Maira en satín sara con corset',
    description: 'Elegante vestido confeccionado en suave satín sara. Diseñado con corset en la parte posterior para brindar un ajuste cómodo y favorecedor.',
    availableSizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: MAIRA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'lida-fiesta',
    name: 'Lida',
    price: 325.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/Lida-fiesta1.webp',
    images: [
      '/gallery/Lida-fiesta1.webp',
      '/gallery/Lida-fiesta2.webp'
    ],
    altText: 'Vestido Lida de 2 piezas en satín sara con brillos en el busto',
    description: 'Exclusivo diseño de 2 piezas confeccionado en satín sara, resaltado con detalles de brillos en la parte del busto y corset en la parte posterior para un ajuste perfecto.',
    availableSizes: ['S', 'M'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: LIDA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'adina-fiesta',
    name: 'Adina',
    price: 185.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/adina-fiesta1.webp',
    images: [
      '/gallery/adina-fiesta1.webp',
    ],
    altText: 'Vestido Adina en tul con brillo',
    description: 'Elegante vestido confeccionado en tul con brillo. Diseñado con corset cerrado en la parte posterior.',
    availableSizes: ['S', 'M'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: ADINA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'esmeralda-fiesta',
    name: 'Esmeralda',
    price: 175.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/esmeralda-fiesta1.webp',
    images: [
      '/gallery/esmeralda-fiesta1.webp',
    ],
    altText: 'Vestido Esmeralda en tul con brillo',
    description: 'Elegante vestido confeccionado en tul con brillo. Diseñado con corset cerrado en la parte posterior.',
    availableSizes: ['S', 'M'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: ESMERALDA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'elsa-fiesta',
    name: 'Elsa',
    price: 185.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/elsa-fiesta1.webp',
    images: [
      '/gallery/elsa-fiesta1.webp',
    ],
    altText: 'Vestido Elsa en tul con brillo',
    description: 'Elegante vestido confeccionado en tul con brillo. Diseñado con corset cerrado en la parte posterior.',
    availableSizes: ['S', 'M'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: ELSA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'rubi-2-piezas-fiesta',
    name: 'Rubí 2 piezas',
    price: 220.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/rubi-2-piezas-fiesta1.webp',
    images: [
      '/gallery/rubi-2-piezas-fiesta1.webp',
    ],
    altText: 'Vestido Rubí de 2 piezas en lentejuelas con tul',
    description: 'Exclusivo vestido de 2 piezas confeccionado en lentejuelas con tul. Diseñado con corset cerrado en la parte posterior.',
    availableSizes: ['S', 'M'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: RUBI-2-PIEZAS-FIESTA',
    isFeatured: true,
  },
  {
    id: 'diana-fiesta',
    name: 'Diana',
    price: 185.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/diana-fiesta1.webp',
    images: [
      '/gallery/diana-fiesta1.webp',
      '/gallery/diana-fiesta2.webp'
    ],
    altText: 'Vestido Diana en tul con brillo',
    description: 'Elegante vestido confeccionado en tul con brillo. Diseñado con corset cerrado en la parte posterior.',
    availableSizes: ['S', 'M'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: DIANA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'neira-fiesta',
    name: 'Neira',
    price: 275.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/Neira-fiesta1.webp',
    images: [
      '/gallery/Neira-fiesta1.webp',
      '/gallery/Neira-fiesta2.webp',
      '/gallery/Neira-fiesta3.webp'
    ],
    altText: 'Vestido Neira en scuba',
    description: 'Elegante vestido confeccionado en tela scuba. Diseñado con corset en la parte posterior.',
    availableSizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: NEIRA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'elara-fiesta',
    name: 'Elara',
    price: 285.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/Elara-fiesta1.webp',
    images: [
      '/gallery/Elara-fiesta1.webp',
      '/gallery/Elara-fiesta2.webp'
    ],
    altText: 'Vestido Elara en tul con brillos',
    description: 'Elegante vestido confeccionado en tul con brillos. Diseñado con corset en la parte posterior.',
    availableSizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: ELARA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'amelia-fiesta',
    name: 'Amelia',
    price: 265.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/amelia-fiesta1.webp',
    images: [
      '/gallery/amelia-fiesta1.webp',
      '/gallery/amelia-fiesta2.webp',
      '/gallery/amelia-fiesta3.webp',
      '/gallery/amelia-fiesta4.webp'
    ],
    altText: 'Vestido Amelia en scuba con tul y glitter',
    description: 'Elegante vestido confeccionado en scuba con tul y glitter. Diseñado con corset en la parte posterior.',
    availableSizes: ['S', 'M'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: AMELIA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'zoe-fiesta',
    name: 'Zoe',
    price: 265.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/Zoe-fiesta1.webp',
    images: [
      '/gallery/Zoe-fiesta1.webp',
      '/gallery/Zoe-fiesta2.webp'
    ],
    altText: 'Vestido Zoe en scuba con tul y glitter',
    description: 'Elegante vestido confeccionado en scuba con tul y glitter. Diseñado con corset en la parte posterior.',
    availableSizes: ['S', 'M'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: ZOE-FIESTA',
    isFeatured: true,
  },
  {
    id: 'layla-fiesta',
    name: 'Layla',
    price: 265.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/Layla-fiesta1.webp',
    images: [
      '/gallery/Layla-fiesta1.webp',
      '/gallery/Layla-fiesta2.webp'
    ],
    altText: 'Vestido Layla en scuba con tul y glitter',
    description: 'Elegante vestido confeccionado en scuba con tul y glitter. Diseñado con corset en la parte posterior.',
    availableSizes: ['S', 'M'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: LAYLA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'nadia-fiesta',
    name: 'Nadia',
    price: 265.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/Nadia-fiesta1.webp',
    images: [
      '/gallery/Nadia-fiesta1.webp',
      '/gallery/Nadia-fiesta2.webp'
    ],
    altText: 'Vestido Nadia en scuba con tul y glitter',
    description: 'Elegante vestido confeccionado en scuba con tul y glitter. Diseñado con corset en la parte posterior.',
    availableSizes: ['S', 'M'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: NADIA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'olivia-fiesta',
    name: 'Olivia',
    price: 265.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/Olivia-fiesta1.webp',
    images: [
      '/gallery/Olivia-fiesta1.webp',
      '/gallery/Olivia-fiesta2.webp'
    ],
    altText: 'Vestido Olivia en scuba con tul y glitter',
    description: 'Elegante vestido confeccionado en scuba con tul y glitter. Diseñado con corset en la parte posterior.',
    availableSizes: ['S', 'M'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: OLIVIA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'naomi-fiesta',
    name: 'Naomi',
    price: 275.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/Naomi-fiesta1.webp',
    images: [
      '/gallery/Naomi-fiesta1.webp',
      '/gallery/Naomi-fiesta2.webp'
    ],
    altText: 'Vestido Naomi en scuba con tul y glitter',
    description: 'Elegante vestido confeccionado en scuba con tul y glitter. Diseñado con corset en la parte posterior.',
    availableSizes: ['S', 'M'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: NAOMI-FIESTA',
    isFeatured: true,
  },
  {
    id: 'luna-fiesta',
    name: 'Luna',
    price: 265.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/Luna-fiesta1.webp',
    images: [
      '/gallery/Luna-fiesta1.webp',
      '/gallery/Luna-fiesta2.webp'
    ],
    altText: 'Vestido Luna en scuba con tul y glitter',
    description: 'Elegante vestido confeccionado en scuba con tul y glitter. Diseñado con corset en la parte posterior.',
    availableSizes: ['S', 'M'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: LUNA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'lea-curvy',
    name: 'Lea (Curvy)',
    price: 385.00,
    currency: 'PEN',
    category: 'Curvy (talla plus)',
    tag: 'Colección Curvy',
    image: '/gallery/lea-curvy1.webp',
    images: [
      '/gallery/lea-curvy1.webp',
      '/gallery/lea-curvy2.webp'
    ],
    altText: 'Vestido Lea (Curvy) en tul licrado',
    description: 'Elegante vestido confeccionado en tul licrado. Diseñado sin corset y con cierre en la parte posterior para mayor comodidad.',
    availableSizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: LEA-CURVY',
    isFeatured: true,
  },
  {
    id: 'malena-curvy',
    name: 'Malena (Curvy)',
    price: 385.00,
    currency: 'PEN',
    category: 'Curvy (talla plus)',
    tag: 'Colección Curvy',
    image: '/gallery/malena-curvy1.webp',
    images: [
      '/gallery/malena-curvy1.webp',
      '/gallery/malena-curvy2.webp'
    ],
    altText: 'Vestido Malena (Curvy) en gasa americana',
    description: 'Elegante vestido confeccionado en gasa americana. Diseñado sin corset y con cierre en la parte posterior para mayor comodidad.',
    availableSizes: ['M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: MALENA-CURVY',
    isFeatured: true,
  },
  {
    id: 'nidia-curvy',
    name: 'Nidia (Curvy)',
    price: 365.00,
    currency: 'PEN',
    category: 'Curvy (talla plus)',
    tag: 'Colección Curvy',
    image: '/gallery/nidia-curvy1.webp',
    images: [
      '/gallery/nidia-curvy1.webp',
      '/gallery/nidia-curvy2.webp'
    ],
    altText: 'Vestido Nidia (Curvy) en gasa americana con encaje',
    description: 'Elegante vestido confeccionado en gasa americana con detalle de encaje en la parte del busto. Diseñado con corset cerrado en la parte posterior.',
    availableSizes: ['M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: NIDIA-CURVY',
    isFeatured: true,
  },
  {
    id: 'irma-curvy',
    name: 'Irma (Curvy)',
    price: 285.00,
    currency: 'PEN',
    category: 'Curvy (talla plus)',
    tag: 'Colección Curvy',
    image: '/gallery/irma-curvy2.webp',
    images: [
      '/gallery/irma-curvy2.webp',
      '/gallery/irma-curvy1.webp'
    ],
    altText: 'Vestido Irma (Curvy) en Satin con brillos en el busto',
    description: 'Elegante vestido línea Curvy confeccionado en Satin con detalles de brillos en la parte del busto. Diseñado con corset y cierre en la parte posterior.',
    availableSizes: ['L', 'XL'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: IRMA-CURVY',
    isFeatured: true,
  },
  {
    id: 'paula-fiesta',
    name: 'Paula',
    price: 325.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/Paula-fiesta1.webp',
    images: [
      '/gallery/Paula-fiesta1.webp',
      '/gallery/Paula-fiesta2.webp'
    ],
    altText: 'Vestido Paula en Satin con encaje en el busto',
    description: 'Elegante vestido confeccionado en tela Satin con detalles de encaje en la parte del busto. Diseñado con corset en la parte posterior.',
    availableSizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: PAULA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'julia-fiesta',
    name: 'Julia',
    price: 285.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/Julia-fiesta1.webp',
    images: [
      '/gallery/Julia-fiesta1.webp',
      '/gallery/Julia-fiesta2.webp'
    ],
    altText: 'Vestido Julia en Escuba con glitter en el busto',
    description: 'Elegante vestido confeccionado en tela Escuba con detalles de glitter en la parte del busto. Diseñado con corset en la parte posterior.',
    availableSizes: ['M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: JULIA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'ofelia-fiesta',
    name: 'Ofelia',
    price: 285.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/ofelia-fiesta1.webp',
    images: [
      '/gallery/ofelia-fiesta1.webp',
      '/gallery/ofelia-fiesta2.webp'
    ],
    altText: 'Vestido Ofelia en Escuba con glitter en el busto',
    description: 'Elegante vestido confeccionado en tela Escuba con detalles de glitter en la parte del busto. Diseñado con corset en la parte posterior.',
    availableSizes: ['XS', 'S', 'M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: OFELIA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'odila-curvy',
    name: 'Odila (Curvy)',
    price: 465.00,
    currency: 'PEN',
    category: 'Curvy (talla plus)',
    tag: 'Colección Curvy',
    image: '/gallery/odila-curvy1.webp',
    images: [
      '/gallery/odila-curvy1.webp',
      '/gallery/odila-curvy2.webp'
    ],
    altText: 'Vestido Odila (Curvy) en gasa americana con encaje',
    description: 'Elegante vestido confeccionado en gasa americana con detalle de encaje en la parte del busto. Diseñado con corset cerrado en la parte posterior.',
    availableSizes: ['M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: ODILA-CURVY',
    isFeatured: true,
  },
  {
    id: 'oriani-fiesta',
    name: 'Oriani',
    price: 285.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/Oriani-fiesta1.webp',
    images: [
      '/gallery/Oriani-fiesta1.webp',
    ],
    altText: 'Vestido Oriani en scuba con brillos',
    description: 'Elegante vestido confeccionado en scuba con brillos. Diseñado con corset en la parte posterior.',
    availableSizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Vino', hex: '#58111A' },
      { name: 'Noche', hex: '#1C274C' },
      { name: 'Lila', hex: '#C497D8' },
      { name: 'Nude', hex: '#DDBFA8' },
      { name: 'Rojo', hex: '#E61C1C' },
      { name: 'Botella', hex: '#1E593E' },
      { name: 'Celeste', hex: '#87CEEB' },
      { name: 'Olivo', hex: '#8A9A5B' },
      { name: 'Dorado', hex: '#C5B358' },
      { name: 'Azulino', hex: '#2B35AF' },
      { name: 'Guinda', hex: '#6B1426' },
      { name: 'Negro', hex: '#121212' }
    ],
    refCode: 'REF: ORIANI-FIESTA',
    isFeatured: true,
  },
  {
    id: 'rosaura-fiesta',
    name: 'Rosaura',
    price: 285.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/rosaura-fiesta1.webp',
    images: [
      '/gallery/rosaura-fiesta1.webp',
      '/gallery/rosaura-fiesta2.webp'
    ],
    altText: 'Vestido Rosaura en scuba con tul y glitter',
    description: 'Elegante vestido confeccionado en scuba con tul y glitter. Diseñado con corset en la parte posterior.',
    availableSizes: ['S', 'M'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: ROSAURA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'rebeca-fiesta',
    name: 'Rebeca',
    price: 235.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/rebeca-fiesta1.webp',
    images: [
      '/gallery/rebeca-fiesta1.webp',
      '/gallery/rebeca-fiesta2.webp'
    ],
    altText: 'Vestido Rebeca en scuba con brillo',
    description: 'Elegante vestido confeccionado en scuba con brillo. Diseñado con corset en la parte posterior.',
    availableSizes: ['S', 'M'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: REBECA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'rayza-fiesta',
    name: 'Rayza',
    price: 235.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/rayza-fiesta1.webp',
    images: [
      '/gallery/rayza-fiesta1.webp',
      '/gallery/rayza-fiesta2.webp'
    ],
    altText: 'Vestido Rayza en scuba con brillo',
    description: 'Elegante vestido confeccionado en scuba con brillo. Diseñado con corset en la parte posterior.',
    availableSizes: ['S', 'M'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: RAYZA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'kaori-fiesta',
    name: 'Kaori',
    price: 265.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/kaori-fiesta1.webp',
    images: [
      '/gallery/kaori-fiesta1.webp',
      '/gallery/kaori-fiesta2.webp'
    ],
    altText: 'Vestido Kaori en scuba con tul y glitter',
    description: 'Elegante vestido confeccionado en scuba con tul y glitter. Diseñado con corset en la parte posterior.',
    availableSizes: ['S', 'M'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: KAORI-FIESTA',
    isFeatured: true,
  },
  {
    id: 'karla-fiesta',
    name: 'Karla',
    price: 285.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/karla-fiesta1.webp',
    images: [
      '/gallery/karla-fiesta1.webp',
      '/gallery/karla-fiesta2.webp'
    ],
    altText: 'Vestido Karla en scuba con tul y glitter',
    description: 'Elegante vestido confeccionado en scuba con tul y glitter. Diseñado con corset en la parte posterior.',
    availableSizes: ['S', 'M'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: KARLA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'liliana-fiesta',
    name: 'Liliana',
    price: 275.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/liliana-fiesta1.webp',
    images: [
      '/gallery/liliana-fiesta1.webp',
      '/gallery/liliana-fiesta2.webp'
    ],
    altText: 'Vestido Liliana en scuba con tul y glitter',
    description: 'Elegante vestido confeccionado en scuba con tul y glitter. Diseñado con corset en la parte posterior.',
    availableSizes: ['S', 'M'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: LILIANA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'olena-fiesta',
    name: 'Olena',
    price: 235.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/olena-fiesta1.webp',
    images: [
      '/gallery/olena-fiesta1.webp',
      '/gallery/olena-fiesta2.webp'
    ],
    altText: 'Vestido Olena en scuba con tul y glitter',
    description: 'Elegante vestido confeccionado en scuba con tul y glitter. Diseñado con corset en la parte posterior.',
    availableSizes: ['S', 'M'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: OLENA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'pamela-fiesta',
    name: 'Pamela',
    price: 275.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/pamela-fiesta1.webp',
    images: [
      '/gallery/pamela-fiesta1.webp',
      '/gallery/pamela-fiesta2.webp'
    ],
    altText: 'Vestido Pamela en scuba con tul',
    description: 'Elegante vestido confeccionado en scuba con tul. Diseñado con corset en la parte posterior.',
    availableSizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: PAMELA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'valentina-fiesta',
    name: 'Valentina',
    price: 220.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/valentina-fiesta1.webp',
    images: [
      '/gallery/valentina-fiesta1.webp',
      '/gallery/valentina-fiesta2.webp'
    ],
    altText: 'Vestido Valentina en satin',
    description: 'Elegante vestido confeccionado en satin. Diseñado con corset en la parte posterior.',
    availableSizes: ['S', 'M'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: VALENTINA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'valeria-fiesta',
    name: 'Valeria',
    price: 320.00,
    currency: 'PEN',
    category: 'Fiesta y gala',
    tag: 'Colección Fiesta',
    image: '/gallery/valeria-fiesta1.webp',
    images: [
      '/gallery/valeria-fiesta1.webp',
      '/gallery/valeria-fiesta2.webp'
    ],
    altText: 'Vestido Valeria en tela con glitter y Satin Zara por dentro',
    description: 'Elegante vestido confeccionado en tela con glitter con forro interno en Satin Zara. Diseñado con corset en la parte posterior.',
    availableSizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: VALERIA-FIESTA',
    isFeatured: true,
  },
  {
    id: 'olinda-curvy',
    name: 'Olinda (Curvy)',
    price: 385.00,
    currency: 'PEN',
    category: 'Curvy (talla plus)',
    tag: 'Colección Curvy',
    image: '/gallery/olinda-curvy1.webp',
    images: [
      '/gallery/olinda-curvy1.webp',
      '/gallery/olinda-curvy2.webp'
    ],
    altText: 'Vestido Olinda (Curvy) en tul licrado',
    description: 'Elegante vestido confeccionado en tul licrado. Diseñado sin corset y con cierre en la parte posterior para mayor comodidad.',
    availableSizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Consultar disponibilidad', hex: '#E0E0E0' }
    ],
    refCode: 'REF: OLINDA-CURVY',
    isFeatured: true,
  }
];

export const CATEGORY_TILES = [
  {
    title: 'Fiesta y Gala',
    category: 'Fiesta y gala',
    imageUrl: '/images/categories/fiesta-gala.jpg',
    colSpan: 'md:col-span-2',
  },
  {
    title: 'Curvy (Talla Plus)',
    category: 'Curvy (talla plus)',
    imageUrl: '/images/categories/curvy-plus.jpg',
    colSpan: '',
  },
  {
    title: 'Vestidos Importados',
    category: 'Vestidos importados',
    imageUrl: '/images/categories/importados.jpg',
    colSpan: '',
  },
  {
    title: 'Enterizos',
    category: 'Enterizos',
    imageUrl: '/images/categories/enterizos.jpg',
    colSpan: 'md:col-span-2',
  },
  {
    title: 'Vestidos Formales',
    category: 'Vestidos formales',
    imageUrl: '/images/categories/formales.jpg',
    colSpan: '',
  },
  {
    title: 'Vestidos Cortos',
    category: 'Vestidos cortos',
    imageUrl: '/images/categories/cortos.jpg',
    colSpan: '',
  },
  {
    title: 'Vestidos de Verano',
    category: 'Vestidos de verano',
    imageUrl: '/images/categories/verano.jpg',
    colSpan: 'md:col-span-2',
  },
  {
    title: 'Conjuntos',
    category: 'Conjuntos',
    imageUrl: '/images/categories/conjuntos.jpg',
    colSpan: '',
  },
  {
    title: 'Colección Invierno',
    category: 'Colección invierno',
    imageUrl: '/images/categories/invierno.jpg',
    colSpan: '',
  },
  {
    title: 'Accesorios & Carteras',
    category: 'Accesorios & carteras',
    imageUrl: '/images/categories/accesorios.jpg',
    colSpan: 'md:col-span-2',
  },
];

export const SIZE_TABLE: SizeMeasurement[] = [
  { sizeLabel: 'XS / 34', chestCm: '84 - 88', waistCm: '66 - 70', hipsCm: '90 - 94', sleeveCm: '60', chestIn: '33" - 34.5"', waistIn: '26" - 27.5"', hipsIn: '35.5" - 37"', sleeveIn: '23.6"' },
  { sizeLabel: 'S / 36', chestCm: '88 - 92', waistCm: '70 - 74', hipsCm: '94 - 98', sleeveCm: '61', chestIn: '34.5" - 36.2"', waistIn: '27.5" - 29.1"', hipsIn: '37" - 38.5"', sleeveIn: '24"' },
  { sizeLabel: 'M / 38', chestCm: '92 - 96', waistCm: '74 - 78', hipsCm: '98 - 102', sleeveCm: '62', chestIn: '36.2" - 37.8"', waistIn: '29.1" - 30.7"', hipsIn: '38.5" - 40.1"', sleeveIn: '24.4"' },
  { sizeLabel: 'L / 40', chestCm: '96 - 102', waistCm: '78 - 84', hipsCm: '102 - 108', sleeveCm: '63', chestIn: '37.8" - 40.1"', waistIn: '30.7" - 33"', hipsIn: '40.1" - 42.5"', sleeveIn: '24.8"' },
  { sizeLabel: 'XL / 42', chestCm: '102 - 108', waistCm: '84 - 90', hipsCm: '108 - 114', sleeveCm: '64', chestIn: '40.1" - 42.5"', waistIn: '33" - 35.4"', hipsIn: '42.5" - 44.8"', sleeveIn: '25.2"' },
];
