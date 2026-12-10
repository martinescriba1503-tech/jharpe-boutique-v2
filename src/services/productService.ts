import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { PRODUCTS as MOCK_PRODUCTS, CATEGORIES as MOCK_CATEGORIES } from '../data/mockData';
import { Product, ProductColor, ProductImageItem } from '../types';
import { deleteStorageImageIfUnreferenced } from './storageService';

export interface ProductUpsertInput {
  name: string;
  refCode: string;
  price: number;
  previousPrice?: number | null;
  category: string;
  description: string;
  tag?: string;
  availableSizes: string[];
  colors: ProductColor[];
  isFeatured: boolean;
  isPublished: boolean;
  images: ProductImageItem[];
}

interface DbProductImageRow {
  id: string;
  image_url: string;
  storage_path: string | null;
  is_primary: boolean;
  display_order: number;
}

interface DbProductRow {
  id: string;
  name: string;
  slug: string;
  ref_code: string;
  description: string;
  price: number | string;
  previous_price: number | string | null;
  currency: string;
  category_name: string;
  tag: string | null;
  alt_text: string | null;
  available_sizes: string[] | null;
  colors: ProductColor[] | null;
  is_featured: boolean;
  is_published: boolean;
  created_at: string;
  updated_at: string;
  product_images?: DbProductImageRow[];
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function mapDbRowToProduct(row: DbProductRow): Product {
  const sortedImages = [...(row.product_images || [])].sort((a, b) => {
    if (a.is_primary !== b.is_primary) return a.is_primary ? -1 : 1;
    return (a.display_order ?? 0) - (b.display_order ?? 0);
  });

  const imageUrls = sortedImages.map((img) => img.image_url).filter(Boolean);
  const primaryUrl = imageUrls[0] || '/images/dresses/gala-nocturna-1.jpg';

  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    refCode: row.ref_code,
    price: Number(row.price),
    previousPrice: row.previous_price != null ? Number(row.previous_price) : undefined,
    currency: row.currency || 'PEN',
    category: row.category_name,
    tag: row.tag || undefined,
    image: primaryUrl,
    images: imageUrls.length > 0 ? imageUrls : [primaryUrl],
    imageRecords: sortedImages.map((img) => ({
      id: img.id,
      imageUrl: img.image_url,
      storagePath: img.storage_path || undefined,
      isPrimary: img.is_primary,
      displayOrder: img.display_order,
    })),
    altText: row.alt_text || `${row.name} - JHARPE Boutique`,
    description: row.description,
    availableSizes: Array.isArray(row.available_sizes) && row.available_sizes.length > 0
      ? row.available_sizes
      : ['S', 'M', 'L'],
    colors:
      Array.isArray(row.colors) && row.colors.length > 0
        ? row.colors
        : [{ name: 'Consultar disponibilidad', hex: '#E0E0E0' }],
    isFeatured: Boolean(row.is_featured),
    isPublished: Boolean(row.is_published),
    isAvailable: Boolean(row.is_published),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export async function fetchPublicProducts(): Promise<{
  products: Product[];
  source: 'supabase' | 'local';
}> {
  if (!isSupabaseConfigured || !supabase) {
    return { products: MOCK_PRODUCTS, source: 'local' };
  }

  try {
    const { data, error } = await supabase
      .from('products')
      .select(
        `
        id, name, slug, ref_code, description, price, previous_price, currency,
        category_name, tag, alt_text, available_sizes, colors,
        is_featured, is_published, created_at, updated_at,
        product_images (id, image_url, storage_path, is_primary, display_order)
      `
      )
      .eq('is_published', true)
      .is('deleted_at', null)
      .order('created_at', { ascending: false });

    if (error || !data || data.length === 0) {
      return { products: MOCK_PRODUCTS, source: 'local' };
    }

    return {
      products: (data as DbProductRow[]).map(mapDbRowToProduct),
      source: 'supabase',
    };
  } catch {
    return { products: MOCK_PRODUCTS, source: 'local' };
  }
}

export async function fetchAdminProducts(): Promise<Product[]> {
  if (!isSupabaseConfigured || !supabase) {
    return MOCK_PRODUCTS.map((p) => ({ ...p, isPublished: true }));
  }

  const { data, error } = await supabase
    .from('products')
    .select(
      `
      id, name, slug, ref_code, description, price, previous_price, currency,
      category_name, tag, alt_text, available_sizes, colors,
      is_featured, is_published, created_at, updated_at,
      product_images (id, image_url, storage_path, is_primary, display_order)
    `
    )
    .is('deleted_at', null)
    .order('updated_at', { ascending: false });

  if (error) {
    throw new Error(`No se pudieron cargar los productos: ${error.message}`);
  }

  return (data as DbProductRow[]).map(mapDbRowToProduct);
}

export async function fetchCategories(): Promise<string[]> {
  if (!isSupabaseConfigured || !supabase) {
    return MOCK_CATEGORIES;
  }

  try {
    const { data, error } = await supabase
      .from('categories')
      .select('name')
      .eq('is_active', true)
      .order('display_order', { ascending: true });

    if (error || !data || data.length === 0) {
      return MOCK_CATEGORIES;
    }

    return ['Todos', ...data.map((row) => row.name)];
  } catch {
    return MOCK_CATEGORIES;
  }
}

async function resolveCategoryId(categoryName: string): Promise<string | null> {
  if (!supabase) return null;
  const { data } = await supabase
    .from('categories')
    .select('id')
    .ilike('name', categoryName.trim())
    .maybeSingle();
  return data?.id || null;
}

export async function createProduct(input: ProductUpsertInput, userId: string): Promise<Product> {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error('Supabase no está configurado.');
  }

  const baseSlug = slugify(input.name) || 'prenda';
  const uniqueSlug = `${baseSlug}-${Date.now().toString(36)}`;
  const refCode =
    input.refCode.trim() || `REF: ${baseSlug.toUpperCase().slice(0, 14)}-${Date.now().toString().slice(-3)}`;
  const categoryId = await resolveCategoryId(input.category);

  const { data: inserted, error } = await supabase
    .from('products')
    .insert({
      name: input.name.trim(),
      slug: uniqueSlug,
      ref_code: refCode,
      description: input.description.trim(),
      price: input.price,
      previous_price: input.previousPrice || null,
      currency: 'PEN',
      category_id: categoryId,
      category_name: input.category,
      tag: input.tag?.trim() || '',
      alt_text: `${input.name.trim()} - JHARPE Boutique`,
      available_sizes: input.availableSizes,
      colors: input.colors,
      is_featured: input.isFeatured,
      is_published: input.isPublished,
      created_by: userId,
      updated_by: userId,
    })
    .select('id')
    .single();

  if (error || !inserted) {
    throw new Error(`No se pudo registrar el producto: ${error?.message || 'Error desconocido'}`);
  }

  if (input.images.length > 0) {
    const imageRows = input.images.map((img, idx) => ({
      product_id: inserted.id,
      image_url: img.imageUrl,
      storage_path: img.storagePath || null,
      is_primary: idx === 0 || Boolean(img.isPrimary),
      display_order: idx,
    }));
    // Ensure only one primary image (the first one marked or index 0)
    const firstPrimaryIdx = Math.max(
      0,
      imageRows.findIndex((r) => r.is_primary)
    );
    imageRows.forEach((r, idx) => {
      r.is_primary = idx === firstPrimaryIdx;
    });

    const { error: imgError } = await supabase.from('product_images').insert(imageRows);
    if (imgError) {
      throw new Error(`Producto creado, pero falló al guardar fotos: ${imgError.message}`);
    }
  }

  const all = await fetchAdminProducts();
  const created = all.find((p) => p.id === inserted.id);
  if (!created) throw new Error('Producto guardado, recarga para visualizarlo.');
  return created;
}

export async function updateProduct(
  productId: string,
  input: ProductUpsertInput,
  userId: string
): Promise<Product> {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error('Supabase no está configurado.');
  }

  const categoryId = await resolveCategoryId(input.category);

  // Fetch existing images to clean up removed storage files safely
  const { data: existingImgs } = await supabase
    .from('product_images')
    .select('id, image_url, storage_path')
    .eq('product_id', productId);

  const { error } = await supabase
    .from('products')
    .update({
      name: input.name.trim(),
      ref_code: input.refCode.trim(),
      description: input.description.trim(),
      price: input.price,
      previous_price: input.previousPrice || null,
      category_id: categoryId,
      category_name: input.category,
      tag: input.tag?.trim() || '',
      alt_text: `${input.name.trim()} - JHARPE Boutique`,
      available_sizes: input.availableSizes,
      colors: input.colors,
      is_featured: input.isFeatured,
      is_published: input.isPublished,
      updated_by: userId,
    })
    .eq('id', productId);

  if (error) {
    throw new Error(`No se pudo actualizar el producto: ${error.message}`);
  }

  // Replace product_images rows cleanly
  await supabase.from('product_images').delete().eq('product_id', productId);

  if (input.images.length > 0) {
    const firstPrimaryIdx = Math.max(
      0,
      input.images.findIndex((img) => img.isPrimary)
    );
    const imageRows = input.images.map((img, idx) => ({
      product_id: productId,
      image_url: img.imageUrl,
      storage_path: img.storagePath || null,
      is_primary: idx === firstPrimaryIdx,
      display_order: idx,
    }));

    const { error: imgError } = await supabase.from('product_images').insert(imageRows);
    if (imgError) {
      throw new Error(`Error al actualizar las fotos: ${imgError.message}`);
    }
  }

  // Safely delete orphaned storage files that were removed from this product
  const newPaths = new Set(input.images.map((i) => i.storagePath).filter(Boolean));
  for (const oldImg of existingImgs || []) {
    if (oldImg.storage_path && !newPaths.has(oldImg.storage_path)) {
      await deleteStorageImageIfUnreferenced(oldImg.storage_path);
    }
  }

  const all = await fetchAdminProducts();
  const updated = all.find((p) => p.id === productId);
  if (!updated) throw new Error('Producto actualizado, recarga para visualizarlo.');
  return updated;
}

export async function toggleProductPublished(
  productId: string,
  isPublished: boolean,
  userId: string
): Promise<void> {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error('Supabase no está configurado.');
  }

  const { error } = await supabase
    .from('products')
    .update({ is_published: isPublished, updated_by: userId })
    .eq('id', productId);

  if (error) {
    throw new Error(`No se pudo cambiar el estado: ${error.message}`);
  }
}

export async function deleteProduct(productId: string): Promise<void> {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error('Supabase no está configurado.');
  }

  const { data: imgs } = await supabase
    .from('product_images')
    .select('storage_path')
    .eq('product_id', productId);

  const { error } = await supabase.from('products').delete().eq('id', productId);
  if (error) {
    throw new Error(`No se pudo eliminar el producto: ${error.message}`);
  }

  for (const img of imgs || []) {
    if (img.storage_path) {
      await deleteStorageImageIfUnreferenced(img.storage_path);
    }
  }
}
