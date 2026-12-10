-- ============================================================================
-- JHARPE BOUTIQUE - SUPABASE SCHEMA, STORAGE & RLS POLICIES
-- Ejecutar en el SQL Editor de tu proyecto Supabase.
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. PROFILES (Usuarios administrativos autorizados)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL DEFAULT '',
  email TEXT NOT NULL UNIQUE,
  role TEXT NOT NULL DEFAULT 'editor' CHECK (role IN ('propietaria', 'administrador', 'editor')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2. CATEGORIES
CREATE TABLE IF NOT EXISTS public.categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  slug TEXT NOT NULL UNIQUE,
  description TEXT DEFAULT '',
  is_active BOOLEAN NOT NULL DEFAULT true,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 3. PRODUCTS
CREATE TABLE IF NOT EXISTS public.products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  ref_code TEXT NOT NULL UNIQUE,
  description TEXT NOT NULL DEFAULT '',
  price NUMERIC(10, 2) NOT NULL CHECK (price >= 0),
  previous_price NUMERIC(10, 2) CHECK (previous_price IS NULL OR previous_price >= 0),
  currency TEXT NOT NULL DEFAULT 'PEN',
  category_id UUID REFERENCES public.categories(id) ON DELETE SET NULL,
  category_name TEXT NOT NULL DEFAULT 'Fiesta y gala',
  tag TEXT DEFAULT '',
  alt_text TEXT DEFAULT '',
  available_sizes JSONB NOT NULL DEFAULT '["S", "M", "L"]'::jsonb,
  colors JSONB NOT NULL DEFAULT '[{"name": "Consultar disponibilidad", "hex": "#E0E0E0"}]'::jsonb,
  is_featured BOOLEAN NOT NULL DEFAULT false,
  is_published BOOLEAN NOT NULL DEFAULT true,
  deleted_at TIMESTAMPTZ DEFAULT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  updated_by UUID REFERENCES auth.users(id) ON DELETE SET NULL
);

-- 4. PRODUCT IMAGES
CREATE TABLE IF NOT EXISTS public.product_images (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  storage_path TEXT,
  is_primary BOOLEAN NOT NULL DEFAULT false,
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_products_published ON public.products (is_published, deleted_at, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_products_category ON public.products (category_id);
CREATE INDEX IF NOT EXISTS idx_products_slug ON public.products (slug);
CREATE INDEX IF NOT EXISTS idx_product_images_product ON public.product_images (product_id, display_order);

-- Updated_at trigger
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = ''
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_products_updated_at ON public.products;
CREATE TRIGGER trg_products_updated_at
  BEFORE UPDATE ON public.products
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

-- ============================================================================
-- HELPER FUNCTIONS FOR RLS (Schema privado no expuesto por Data API)
-- ============================================================================

CREATE SCHEMA IF NOT EXISTS private;
GRANT USAGE ON SCHEMA private TO anon, authenticated;

CREATE OR REPLACE FUNCTION private.is_admin_user()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT auth.uid() IS NOT NULL AND EXISTS (
    SELECT 1
    FROM public.profiles
    WHERE id = auth.uid()
      AND role IN ('propietaria', 'administrador', 'editor')
  );
$$;

CREATE OR REPLACE FUNCTION private.is_owner_or_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT auth.uid() IS NOT NULL AND EXISTS (
    SELECT 1
    FROM public.profiles
    WHERE id = auth.uid()
      AND role IN ('propietaria', 'administrador')
  );
$$;

CREATE OR REPLACE FUNCTION private.is_owner()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT auth.uid() IS NOT NULL AND EXISTS (
    SELECT 1
    FROM public.profiles
    WHERE id = auth.uid()
      AND role = 'propietaria'
  );
$$;

GRANT EXECUTE ON FUNCTION private.is_admin_user() TO anon, authenticated;
GRANT EXECUTE ON FUNCTION private.is_owner_or_admin() TO anon, authenticated;
GRANT EXECUTE ON FUNCTION private.is_owner() TO anon, authenticated;

-- ============================================================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================================================

GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT SELECT ON public.categories, public.products, public.product_images TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.categories, public.products, public.product_images TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.profiles TO authenticated;

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_images ENABLE ROW LEVEL SECURITY;

-- Profiles: users can view their own profile; only propietaria can list/manage all
DROP POLICY IF EXISTS "profiles_select_self_or_owner" ON public.profiles;
CREATE POLICY "profiles_select_self_or_owner"
  ON public.profiles FOR SELECT
  TO authenticated
  USING (id = (SELECT auth.uid()) OR private.is_owner());

DROP POLICY IF EXISTS "profiles_owner_manage" ON public.profiles;
CREATE POLICY "profiles_owner_manage"
  ON public.profiles FOR ALL
  TO authenticated
  USING (private.is_owner())
  WITH CHECK (private.is_owner());

-- Categories: public reads active categories; admins manage
DROP POLICY IF EXISTS "categories_public_read" ON public.categories;
CREATE POLICY "categories_public_read"
  ON public.categories FOR SELECT
  TO anon, authenticated
  USING (is_active = true OR private.is_admin_user());

DROP POLICY IF EXISTS "categories_admin_write" ON public.categories;
CREATE POLICY "categories_admin_write"
  ON public.categories FOR ALL
  TO authenticated
  USING (private.is_owner_or_admin())
  WITH CHECK (private.is_owner_or_admin());

-- Products: public reads only published and not deleted; admins read all
DROP POLICY IF EXISTS "products_public_read" ON public.products;
CREATE POLICY "products_public_read"
  ON public.products FOR SELECT
  TO anon, authenticated
  USING ((is_published = true AND deleted_at IS NULL) OR private.is_admin_user());

DROP POLICY IF EXISTS "products_admin_insert" ON public.products;
CREATE POLICY "products_admin_insert"
  ON public.products FOR INSERT
  TO authenticated
  WITH CHECK (private.is_admin_user());

DROP POLICY IF EXISTS "products_admin_update" ON public.products;
CREATE POLICY "products_admin_update"
  ON public.products FOR UPDATE
  TO authenticated
  USING (private.is_admin_user())
  WITH CHECK (private.is_admin_user());

DROP POLICY IF EXISTS "products_owner_or_admin_delete" ON public.products;
CREATE POLICY "products_owner_or_admin_delete"
  ON public.products FOR DELETE
  TO authenticated
  USING (private.is_owner_or_admin());

-- Product Images: public reads images of published products; admins manage
DROP POLICY IF EXISTS "product_images_public_read" ON public.product_images;
CREATE POLICY "product_images_public_read"
  ON public.product_images FOR SELECT
  TO anon, authenticated
  USING (
    private.is_admin_user()
    OR EXISTS (
      SELECT 1 FROM public.products p
      WHERE p.id = product_id
        AND p.is_published = true
        AND p.deleted_at IS NULL
    )
  );

DROP POLICY IF EXISTS "product_images_admin_write" ON public.product_images;
CREATE POLICY "product_images_admin_write"
  ON public.product_images FOR ALL
  TO authenticated
  USING (private.is_admin_user())
  WITH CHECK (private.is_admin_user());

-- ============================================================================
-- STORAGE BUCKET & POLICIES (product-images)
-- ============================================================================

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'product-images',
  'product-images',
  true,
  5242880,
  ARRAY['image/webp', 'image/jpeg', 'image/png']
)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "product_images_bucket_public_read" ON storage.objects;
CREATE POLICY "product_images_bucket_public_read"
  ON storage.objects FOR SELECT
  TO anon, authenticated
  USING (bucket_id = 'product-images');

DROP POLICY IF EXISTS "product_images_bucket_admin_insert" ON storage.objects;
CREATE POLICY "product_images_bucket_admin_insert"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'product-images' AND private.is_admin_user());

DROP POLICY IF EXISTS "product_images_bucket_admin_update" ON storage.objects;
CREATE POLICY "product_images_bucket_admin_update"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (bucket_id = 'product-images' AND private.is_admin_user())
  WITH CHECK (bucket_id = 'product-images' AND private.is_admin_user());

DROP POLICY IF EXISTS "product_images_bucket_admin_delete" ON storage.objects;
CREATE POLICY "product_images_bucket_admin_delete"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (bucket_id = 'product-images' AND private.is_admin_user());

-- ============================================================================
-- SEED CATEGORIES
-- ============================================================================

INSERT INTO public.categories (name, slug, display_order)
VALUES
  ('Fiesta y gala', 'fiesta-y-gala', 1),
  ('Accesorios & carteras', 'accesorios-y-carteras', 2),
  ('Vestidos cortos', 'vestidos-cortos', 3),
  ('Curvy (talla plus)', 'curvy-talla-plus', 4),
  ('Vestidos de verano', 'vestidos-de-verano', 5),
  ('Colección invierno', 'coleccion-invierno', 6),
  ('Conjuntos', 'conjuntos', 7),
  ('Vestidos importados', 'vestidos-importados', 8),
  ('Enterizos', 'enterizos', 9),
  ('Vestidos formales', 'vestidos-formales', 10)
ON CONFLICT (slug) DO NOTHING;

-- ============================================================================
-- ASIGNAR ACCESO DE PROPIETARIA / ADMINISTRADOR (Ejecutar tras crear el usuario en Auth)
-- Reemplaza 'tu_correo@ejemplo.com' por el correo real creado en Authentication -> Users
-- ============================================================================
-- INSERT INTO public.profiles (id, full_name, email, role)
-- SELECT id, 'Propietaria JHARPE', email, 'propietaria'
-- FROM auth.users
-- WHERE email = 'tu_correo@ejemplo.com'
-- ON CONFLICT (id) DO UPDATE SET role = 'propietaria';

