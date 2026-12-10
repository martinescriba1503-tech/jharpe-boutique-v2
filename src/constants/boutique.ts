import { Product } from '../types';

export const WHATSAPP_NUMBER = '51934050183';

export const STORE_INFO = {
  brand: 'JHARPE',
  fullBrand: 'JHARPE BOUTIQUE',
  tagline: 'Alta Costura & Moda Femenina',
  addressLine1: 'Av. Santiago Antúnes de Mayolo 1084',
  addressLine2: 'Galería de Moda • Piso 2 - Stand I',
  district: 'Distrito de Los Olivos, Lima',
  reference: 'A una cuadra del Mercado Covida',
  tiktokUrl: 'https://www.tiktok.com/@jharpe_boutique',
  deliveryPolicy:
    'Las prendas deben ser revisadas al momento de la entrega. Una vez entregada y revisada la prenda, no se aceptan cambios ni devoluciones.',
};

export const DEFAULT_WHATSAPP_GREETING =
  '¡Hola! 👋✨ Bienvenida a Jharpe Boutique.👗👠\n\nGracias por escribirnos. Será un gusto ayudarte a encontrar el vestido perfecto. 💖';

export function buildWhatsAppUrl(message: string = DEFAULT_WHATSAPP_GREETING): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildProductWhatsAppUrl(
  product: Product,
  selectedSize?: string,
  selectedColor?: string,
  quantity: number = 1
): string {
  const sizePart = selectedSize ? `\n• Talla: ${selectedSize}` : '';
  const colorPart =
    selectedColor && selectedColor !== 'Consultar disponibilidad'
      ? `\n• Color: ${selectedColor}`
      : '';
  const message =
    `¡Hola! 👋✨ Bienvenida a Jharpe Boutique.👗👠\n\n` +
    `Quisiera consultar disponibilidad de esta prenda:\n` +
    `• Producto: ${product.name}\n` +
    `• Código: ${product.refCode}\n` +
    `• Precio: S/ ${product.price.toFixed(2)}` +
    sizePart +
    colorPart +
    `\n• Cantidad: ${quantity}\n\n¡Muchas gracias! 💖`;

  return buildWhatsAppUrl(message);
}

export function matchesCategory(productCategory: string, selectedCategory: string): boolean {
  if (!selectedCategory || selectedCategory === 'Todos') return true;
  const sel = selectedCategory.toLowerCase().trim();
  const cat = productCategory.toLowerCase().trim();
  if (cat === sel) return true;
  if (sel.includes('invierno') && cat.includes('invierno')) return true;
  if (sel.includes('curvy') && cat.includes('curvy')) return true;
  if (sel.includes('accesorios') && (cat.includes('accesorio') || cat.includes('cartera'))) return true;
  if (sel.includes('importado') && cat.includes('importad')) return true;
  if (sel.includes('corto') && cat.includes('corto')) return true;
  if (sel.includes('verano') && cat.includes('verano')) return true;
  if (sel.includes('conjunto') && cat.includes('conjunto')) return true;
  if (sel.includes('enterizo') && cat.includes('enterizo')) return true;
  if (sel.includes('formal') && cat.includes('formal')) return true;
  if (sel.includes('fiesta') && cat.includes('fiesta')) return true;
  return false;
}
