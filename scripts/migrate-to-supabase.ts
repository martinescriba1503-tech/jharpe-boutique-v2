import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';
import { PRODUCTS, CATEGORIES } from '../src/data/mockData';

dotenv.config({ path: '.env.local' });
dotenv.config();

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceRoleKey) {
  console.error(
    'Faltan variables de entorno: VITE_SUPABASE_URL y SUPABASE_SERVICE_ROLE_KEY son obligatorias para migrar.'
  );
  process.exit(1);
}

const supabase = createClient(supabaseUrl, serviceRoleKey, {
  auth: { persistSession: false },
});

const BUCKET = 'product-images';

function normalizeCategoryName(raw: string): string {
  const lower = raw.toLowerCase().trim();
  if (lower.includes('invierno')) return 'Colección invierno';
  if (lower.includes('accesorio') || lower.includes('cartera')) return 'Accesorios & carteras';
  if (lower.includes('curvy')) return 'Curvy (talla plus)';
  if (lower.includes('corto')) return 'Vestidos cortos';
  if (lower.includes('verano')) return 'Vestidos de verano';
  if (lower.includes('conjunto')) return 'Conjuntos';
  if (lower.includes('importad')) return 'Vestidos importados';
  if (lower.includes('enterizo')) return 'Enterizos';
  if (lower.includes('formal')) return 'Vestidos formales';
  if (lower.includes('fiesta') || lower.includes('gala')) return 'Fiesta y gala';
  return raw.trim();
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

async function ensureGalleryImageUploaded(localPublicPath: string): Promise<{
  imageUrl: string;
  storagePath: string;
}> {
  const cleanRel = localPublicPath.replace(/^\//, '');
  const fullPath = path.resolve(process.cwd(), 'public', cleanRel);

  if (!fs.existsSync(fullPath)) {
    throw new Error(`Archivo local no encontrado: ${fullPath}`);
  }

  const filename = path.basename(fullPath);
  const storagePath = `catalog/${filename}`;

  const { data: existingList } = await supabase.storage
    .from(BUCKET)
    .list('catalog', { search: filename });

  const alreadyExists = existingList?.some((f) => f.name === filename);

  if (!alreadyExists) {
    const buffer = fs.readFileSync(fullPath);
    const ext = path.extname(filename).toLowerCase();
    const contentType =
      ext === '.webp'
        ? 'image/webp'
        : ext === '.png'
        ? 'image/png'
        : 'image/jpeg';

    const { error } = await supabase.storage.from(BUCKET).upload(storagePath, buffer, {
      contentType,
      cacheControl: '31536000',
      upsert: false,
    });

    if (error && !error.message.toLowerCase().includes('already exists')) {
      throw new Error(`Error subiendo ${filename}: ${error.message}`);
    }
  }

  const {
    data: { publicUrl },
  } = supabase.storage.from(BUCKET).getPublicUrl(storagePath);

  return { imageUrl: publicUrl, storagePath };
}

async function migrate() {
  console.log(`Iniciando migración idempotente de ${PRODUCTS.length} productos...`);

  // 1. Ensure categories exist
  const catNames = CATEGORIES.filter((c) => c !== 'Todos');
  const categoryMap = new Map<string, string>();

  for (let i = 0; i < catNames.length; i++) {
    const name = catNames[i];
    const slug = slugify(name);
    const { data, error } = await supabase
      .from('categories')
      .upsert(
        {
          name,
          slug,
          is_active: true,
          display_order: i + 1,
        },
        { onConflict: 'slug' }
      )
      .select('id, name')
      .single();

    if (error) {
      throw new Error(`Error en categoría ${name}: ${error.message}`);
    }
    if (data) {
      categoryMap.set(name.toLowerCase(), data.id);
    }
  }

  let migratedCount = 0;
  let uploadedImagesCount = 0;
  const imageCache = new Map<string, { imageUrl: string; storagePath: string }>();

  for (const p of PRODUCTS) {
    const canonicalCat = normalizeCategoryName(p.category);
    const categoryId = categoryMap.get(canonicalCat.toLowerCase()) || null;

    const { data: productRow, error: prodErr } = await supabase
      .from('products')
      .upsert(
        {
          name: p.name,
          slug: p.id,
          ref_code: p.refCode,
          description: p.description,
          price: p.price,
          currency: p.currency || 'PEN',
          category_id: categoryId,
          category_name: canonicalCat,
          tag: p.tag || '',
          alt_text: p.altText || p.name,
          available_sizes: p.availableSizes,
          colors: p.colors,
          is_featured: Boolean(p.isFeatured),
          is_published: true,
          deleted_at: null,
        },
        { onConflict: 'slug' }
      )
      .select('id')
      .single();

    if (prodErr || !productRow) {
      console.error(`Error migrando ${p.id}:`, prodErr?.message);
      continue;
    }

    const imgList = Array.from(new Set([p.image, ...(p.images || [])].filter(Boolean)));
    const { data: existingImages } = await supabase
      .from('product_images')
      .select('storage_path')
      .eq('product_id', productRow.id);

    const existingPaths = new Set(
      (existingImages || []).map((i) => i.storage_path).filter(Boolean)
    );

    for (let idx = 0; idx < imgList.length; idx++) {
      const localPath = imgList[idx];
      let uploaded = imageCache.get(localPath);
      if (!uploaded) {
        uploaded = await ensureGalleryImageUploaded(localPath);
        imageCache.set(localPath, uploaded);
        uploadedImagesCount++;
      }

      if (!existingPaths.has(uploaded.storagePath)) {
        const { error: imgErr } = await supabase.from('product_images').insert({
          product_id: productRow.id,
          image_url: uploaded.imageUrl,
          storage_path: uploaded.storagePath,
          is_primary: idx === 0,
          display_order: idx,
        });
        if (imgErr) {
          console.error(`Error asociando imagen ${localPath} a ${p.id}:`, imgErr.message);
        }
      }
    }

    migratedCount++;
    if (migratedCount % 25 === 0) {
      console.log(`Progreso: ${migratedCount}/${PRODUCTS.length} productos procesados...`);
    }
  }

  console.log(`\nMigración completada: ${migratedCount}/${PRODUCTS.length} productos sincronizados.`);
  console.log(`Imágenes verificadas/subidas: ${uploadedImagesCount}.`);
}

migrate().catch((err) => {
  console.error('Fallo en migración:', err);
  process.exit(1);
});
