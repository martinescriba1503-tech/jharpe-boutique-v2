export interface ProductColor {
  name: string;
  hex: string;
}

export interface ProductImageItem {
  id?: string;
  imageUrl: string;
  storagePath?: string;
  isPrimary?: boolean;
  displayOrder?: number;
}

export interface Product {
  id: string;
  name: string;
  slug?: string;
  price: number;
  previousPrice?: number;
  currency: string;
  category: string;
  tag?: string;
  image: string;
  images?: string[];
  imageRecords?: ProductImageItem[];
  altText: string;
  description: string;
  availableSizes: string[];
  colors: ProductColor[];
  refCode: string;
  isFeatured?: boolean;
  isPublished?: boolean;
  isAvailable?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface CartItem {
  id: string;
  product: Product;
  selectedSize: string;
  selectedColor?: string;
  quantity: number;
}

export interface CustomerDetails {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  deliveryMethod: 'envio' | 'recojo';
  notes?: string;
}

export interface VoucherData {
  voucherNumber: string;
  clientName: string;
  clientPhone: string;
  date: string;
  items: CartItem[];
  totalAmount: number;
  verified: boolean;
}

export interface SizeMeasurement {
  sizeLabel: string;
  chestCm: string;
  waistCm: string;
  hipsCm: string;
  sleeveCm: string;
  chestIn: string;
  waistIn: string;
  hipsIn: string;
  sleeveIn: string;
}

export type ViewTab = 'home' | 'catalog' | 'how-to-buy' | 'size-guide' | 'receipt';
