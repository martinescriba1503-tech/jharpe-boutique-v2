import { supabase, isSupabaseConfigured } from '../lib/supabase';

export const PRODUCT_IMAGES_BUCKET = 'product-images';
const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB before compression
const ALLOWED_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif'];

export interface UploadedImageResult {
  imageUrl: string;
  storagePath: string;
}

export function validateImageFile(file: File): string | null {
  if (!ALLOWED_MIME_TYPES.includes(file.type) && !file.name.match(/\.(jpe?g|png|webp)$/i)) {
    return `El archivo "${file.name}" no tiene un formato válido (usa JPG, PNG o WebP).`;
  }
  if (file.size > MAX_FILE_SIZE_BYTES) {
    return `La imagen "${file.name}" supera el límite de 10 MB.`;
  }
  return null;
}

async function compressImageToWebP(file: File, maxDimension = 1400, quality = 0.86): Promise<Blob> {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return file;
  }

  return new Promise((resolve) => {
    const img = new Image();
    const objectUrl = URL.createObjectURL(file);

    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      let { width, height } = img;
      if (width > maxDimension || height > maxDimension) {
        if (width > height) {
          height = Math.round((height * maxDimension) / width);
          width = maxDimension;
        } else {
          width = Math.round((width * maxDimension) / height);
          height = maxDimension;
        }
      }

      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve(file);
        return;
      }

      ctx.drawImage(img, 0, 0, width, height);
      canvas.toBlob(
        (blob) => {
          resolve(blob || file);
        },
        'image/webp',
        quality
      );
    };

    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(file);
    };

    img.src = objectUrl;
  });
}

function sanitizeSegment(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
}

export async function uploadProductImage(
  file: File,
  productSlug: string
): Promise<UploadedImageResult> {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error('Supabase no está configurado para subir imágenes.');
  }

  const validationError = validateImageFile(file);
  if (validationError) {
    throw new Error(validationError);
  }

  const optimizedBlob = await compressImageToWebP(file);
  const isWebP = optimizedBlob.type === 'image/webp';
  const ext = isWebP ? 'webp' : file.name.split('.').pop()?.toLowerCase() || 'jpg';
  const folder = sanitizeSegment(productSlug || 'producto') || 'producto';
  const uniqueName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const storagePath = `products/${folder}/${uniqueName}`;

  const { error: uploadError } = await supabase.storage
    .from(PRODUCT_IMAGES_BUCKET)
    .upload(storagePath, optimizedBlob, {
      contentType: optimizedBlob.type || 'image/webp',
      cacheControl: '31536000',
      upsert: false,
    });

  if (uploadError) {
    throw new Error(`No se pudo subir la imagen: ${uploadError.message}`);
  }

  const {
    data: { publicUrl },
  } = supabase.storage.from(PRODUCT_IMAGES_BUCKET).getPublicUrl(storagePath);

  return {
    imageUrl: publicUrl,
    storagePath,
  };
}

export async function deleteStorageImageIfUnreferenced(storagePath?: string | null): Promise<void> {
  if (!storagePath || !isSupabaseConfigured || !supabase) return;

  // Check if any other product_images row still references this storagePath
  const { count, error } = await supabase
    .from('product_images')
    .select('id', { count: 'exact', head: true })
    .eq('storage_path', storagePath);

  if (error || (count && count > 0)) {
    return;
  }

  await supabase.storage.from(PRODUCT_IMAGES_BUCKET).remove([storagePath]);
}
