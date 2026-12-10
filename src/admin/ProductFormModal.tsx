import React, { useState, useEffect, useRef } from 'react';
import { Product, ProductColor, ProductImageItem } from '../types';
import { ProductUpsertInput } from '../services/productService';
import { uploadProductImage, validateImageFile } from '../services/storageService';
import {
  X,
  Upload,
  Star,
  Trash2,
  ArrowLeft,
  ArrowRight,
  Plus,
  Loader2,
  Check,
  ImagePlus,
} from 'lucide-react';

interface ProductFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  productToEdit: Product | null;
  categories: string[];
  onSave: (input: ProductUpsertInput, editingProductId?: string) => Promise<void>;
}

const STANDARD_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Única'];

const COLOR_PRESETS: ProductColor[] = [
  { name: 'Negro', hex: '#171717' },
  { name: 'Marfil', hex: '#F4F0E8' },
  { name: 'Champagne', hex: '#E8DDCB' },
  { name: 'Dorado', hex: '#C5A572' },
  { name: 'Violeta', hex: '#A020F0' },
  { name: 'Vino / Borgoña', hex: '#6B1D2F' },
  { name: 'Rojo', hex: '#B91C1C' },
  { name: 'Azul Marino', hex: '#1E293B' },
  { name: 'Verde Esmeralda', hex: '#065F46' },
  { name: 'Rosa Palo', hex: '#D8A7B1' },
  { name: 'Plateado', hex: '#CBD5E1' },
];

export const ProductFormModal: React.FC<ProductFormModalProps> = ({
  isOpen,
  onClose,
  productToEdit,
  categories,
  onSave,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const availableCategories = categories.filter((c) => c !== 'Todos');

  const [name, setName] = useState('');
  const [refCode, setRefCode] = useState('');
  const [price, setPrice] = useState('');
  const [previousPrice, setPreviousPrice] = useState('');
  const [category, setCategory] = useState(availableCategories[0] || 'Fiesta y gala');
  const [tag, setTag] = useState('');
  const [description, setDescription] = useState('');
  const [sizes, setSizes] = useState<string[]>(['S', 'M', 'L']);
  const [customSize, setCustomSize] = useState('');
  const [colors, setColors] = useState<ProductColor[]>([
    { name: 'Consultar disponibilidad', hex: '#E0E0E0' },
  ]);
  const [customColorName, setCustomColorName] = useState('');
  const [customColorHex, setCustomColorHex] = useState('#A020F0');
  const [isFeatured, setIsFeatured] = useState(false);
  const [isPublished, setIsPublished] = useState(true);
  const [images, setImages] = useState<ProductImageItem[]>([]);

  const [uploadingCount, setUploadingCount] = useState(0);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setError(null);

    if (productToEdit) {
      setName(productToEdit.name);
      setRefCode(productToEdit.refCode || '');
      setPrice(String(productToEdit.price));
      setPreviousPrice(
        productToEdit.previousPrice ? String(productToEdit.previousPrice) : ''
      );
      setCategory(productToEdit.category || availableCategories[0] || 'Fiesta y gala');
      setTag(productToEdit.tag || '');
      setDescription(productToEdit.description || '');
      setSizes(
        productToEdit.availableSizes?.length
          ? productToEdit.availableSizes.map((s) => s.split('/')[0].trim())
          : ['S', 'M', 'L']
      );
      setColors(
        productToEdit.colors?.length
          ? productToEdit.colors
          : [{ name: 'Consultar disponibilidad', hex: '#E0E0E0' }]
      );
      setIsFeatured(Boolean(productToEdit.isFeatured));
      setIsPublished(productToEdit.isPublished !== false);

      if (productToEdit.imageRecords && productToEdit.imageRecords.length > 0) {
        setImages(productToEdit.imageRecords);
      } else {
        const urls =
          productToEdit.images && productToEdit.images.length > 0
            ? productToEdit.images
            : productToEdit.image
            ? [productToEdit.image]
            : [];
        setImages(
          urls.map((url, idx) => ({
            imageUrl: url,
            isPrimary: idx === 0,
            displayOrder: idx,
          }))
        );
      }
    } else {
      setName('');
      setRefCode('');
      setPrice('');
      setPreviousPrice('');
      setCategory(availableCategories[0] || 'Fiesta y gala');
      setTag('');
      setDescription('');
      setSizes(['S', 'M', 'L']);
      setColors([{ name: 'Consultar disponibilidad', hex: '#E0E0E0' }]);
      setIsFeatured(false);
      setIsPublished(true);
      setImages([]);
    }
  }, [isOpen, productToEdit]);

  if (!isOpen) return null;

  const toggleSize = (sz: string) => {
    setSizes((prev) =>
      prev.includes(sz) ? prev.filter((item) => item !== sz) : [...prev, sz]
    );
  };

  const handleAddCustomSize = () => {
    const clean = customSize.trim().toUpperCase();
    if (!clean) return;
    if (!sizes.includes(clean)) {
      setSizes((prev) => [...prev, clean]);
    }
    setCustomSize('');
  };

  const togglePresetColor = (preset: ProductColor) => {
    setColors((prev) => {
      const exists = prev.some(
        (c) => c.name.toLowerCase() === preset.name.toLowerCase()
      );
      const filtered = prev.filter(
        (c) => c.name.toLowerCase() !== 'consultar disponibilidad'
      );
      if (exists) {
        const next = filtered.filter(
          (c) => c.name.toLowerCase() !== preset.name.toLowerCase()
        );
        return next.length > 0
          ? next
          : [{ name: 'Consultar disponibilidad', hex: '#E0E0E0' }];
      }
      return [...filtered, preset];
    });
  };

  const handleAddCustomColor = () => {
    const cleanName = customColorName.trim();
    if (!cleanName) return;
    setColors((prev) => {
      const filtered = prev.filter(
        (c) => c.name.toLowerCase() !== 'consultar disponibilidad'
      );
      if (filtered.some((c) => c.name.toLowerCase() === cleanName.toLowerCase())) {
        return filtered;
      }
      return [...filtered, { name: cleanName, hex: customColorHex }];
    });
    setCustomColorName('');
  };

  const handleFilesSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileList = e.target.files;
    if (!fileList || fileList.length === 0) return;

    const files: File[] = Array.from(fileList);
    setError(null);

    for (const file of files) {
      const err = validateImageFile(file);
      if (err) {
        setError(err);
        if (fileInputRef.current) fileInputRef.current.value = '';
        return;
      }
    }

    setUploadingCount((c) => c + files.length);
    const slugHint = name.trim() || refCode.trim() || 'prenda-jharpe';

    try {
      const uploaded: ProductImageItem[] = [];
      for (const file of files) {
        const res = await uploadProductImage(file, slugHint);
        uploaded.push({
          imageUrl: res.imageUrl,
          storagePath: res.storagePath,
          isPrimary: false,
          displayOrder: images.length + uploaded.length,
        });
      }

      setImages((prev) => {
        const combined = [...prev, ...uploaded];
        if (!combined.some((img) => img.isPrimary) && combined.length > 0) {
          combined[0] = { ...combined[0], isPrimary: true };
        }
        return combined;
      });
    } catch (err: any) {
      setError(err?.message || 'Error al subir las fotografías.');
    } finally {
      setUploadingCount((c) => Math.max(0, c - files.length));
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleSetPrimary = (index: number) => {
    setImages((prev) =>
      prev.map((img, idx) => ({
        ...img,
        isPrimary: idx === index,
      }))
    );
  };

  const handleMoveImage = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= images.length) return;
    setImages((prev) => {
      const next = [...prev];
      const temp = next[index];
      next[index] = next[target];
      next[target] = temp;
      return next.map((img, idx) => ({ ...img, displayOrder: idx }));
    });
  };

  const handleRemoveImage = (index: number) => {
    setImages((prev) => {
      const next = prev.filter((_, idx) => idx !== index);
      if (next.length > 0 && !next.some((img) => img.isPrimary)) {
        next[0] = { ...next[0], isPrimary: true };
      }
      return next;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const parsedPrice = Number(price);
    const parsedPrevPrice = previousPrice.trim() ? Number(previousPrice) : null;

    if (!name.trim()) {
      setError('Ingresa el nombre de la prenda.');
      return;
    }
    if (Number.isNaN(parsedPrice) || parsedPrice <= 0) {
      setError('Ingresa un precio válido en soles.');
      return;
    }
    if (sizes.length === 0) {
      setError('Selecciona al menos una talla disponible.');
      return;
    }
    if (images.length === 0) {
      setError('Sube al menos una fotografía del producto.');
      return;
    }
    if (uploadingCount > 0) {
      setError('Espera a que terminen de subirse todas las fotografías.');
      return;
    }

    setSaving(true);
    try {
      await onSave(
        {
          name: name.trim(),
          refCode: refCode.trim(),
          price: parsedPrice,
          previousPrice: parsedPrevPrice && parsedPrevPrice > 0 ? parsedPrevPrice : null,
          category,
          tag: tag.trim(),
          description: description.trim() || `${name.trim()} de la colección JHARPE Boutique.`,
          availableSizes: sizes,
          colors,
          isFeatured,
          isPublished,
          images,
        },
        productToEdit?.id
      );
      onClose();
    } catch (err: any) {
      setError(err?.message || 'No se pudo guardar el producto.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#050508]/80 backdrop-blur-md flex items-start sm:items-center justify-center p-2 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-[#0B0B12] text-white w-full max-w-3xl rounded-3xl border border-white/[0.12] shadow-[0_24px_70px_-15px_rgba(160,32,240,0.35)] my-4 overflow-hidden"
      >
        {/* Header */}
        <div className="bg-[#050508] border-b border-white/[0.08] px-5 sm:px-8 py-5 flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase tracking-[0.24em] text-[#C5A572] font-semibold block">
              {productToEdit ? 'Editar Prenda' : 'Nuevo Registro'}
            </span>
            <h2 className="font-editorial text-2xl sm:text-3xl text-white font-normal">
              {productToEdit ? (
                productToEdit.name
              ) : (
                <>
                  Agregar <span className="italic text-[#BC72FF] font-light">Producto</span>
                </>
              )}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full bg-[#101018] border border-white/10 text-[#92929E] hover:text-white hover:border-[#A020F0] transition-colors cursor-pointer"
            aria-label="Cerrar formulario"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 sm:p-8 space-y-6 max-h-[82vh] overflow-y-auto">
          {error && (
            <div className="p-3.5 rounded-2xl bg-[#D946EF]/15 border border-[#D946EF]/50 text-[#F5D0FE] text-xs font-medium">
              {error}
            </div>
          )}

          {/* Basic Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-[11px] uppercase tracking-[0.16em] text-[#92929E] font-semibold mb-1.5">
                Nombre del producto <span className="text-[#D946EF]">*</span>
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ej. Vestido Gala Aurelia"
                className="w-full bg-[#101018] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-[#92929E] focus:outline-none focus:border-[#A020F0]"
              />
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-[0.16em] text-[#92929E] font-semibold mb-1.5">
                Precio (S/) <span className="text-[#D946EF]">*</span>
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="275.00"
                className="w-full bg-[#101018] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-[#92929E] focus:outline-none focus:border-[#A020F0]"
              />
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-[0.16em] text-[#92929E] font-semibold mb-1.5">
                Precio anterior opcional (S/)
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={previousPrice}
                onChange={(e) => setPreviousPrice(e.target.value)}
                placeholder="Ej. 320.00"
                className="w-full bg-[#101018] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-[#92929E] focus:outline-none focus:border-[#A020F0]"
              />
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-[0.16em] text-[#92929E] font-semibold mb-1.5">
                Categoría <span className="text-[#D946EF]">*</span>
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-[#101018] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#A020F0]"
              >
                {availableCategories.map((cat) => (
                  <option key={cat} value={cat} className="bg-[#0B0B12] text-white">
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-[0.16em] text-[#92929E] font-semibold mb-1.5">
                Código de referencia
              </label>
              <input
                type="text"
                value={refCode}
                onChange={(e) => setRefCode(e.target.value)}
                placeholder="Se genera automático si se deja vacío"
                className="w-full bg-[#101018] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-[#92929E] focus:outline-none focus:border-[#A020F0]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-[11px] uppercase tracking-[0.16em] text-[#92929E] font-semibold mb-1.5">
                Etiqueta opcional (ej. Nuevo, Fiesta &amp; Gala)
              </label>
              <input
                type="text"
                value={tag}
                onChange={(e) => setTag(e.target.value)}
                placeholder="Ej. Nueva Colección"
                className="w-full bg-[#101018] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-[#92929E] focus:outline-none focus:border-[#A020F0]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-[11px] uppercase tracking-[0.16em] text-[#92929E] font-semibold mb-1.5">
                Descripción
              </label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe el tipo de tela, detalles de confección, entalle y ocasión..."
                className="w-full bg-[#101018] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-[#92929E] focus:outline-none focus:border-[#A020F0]"
              />
            </div>
          </div>

          {/* Sizes */}
          <div className="bg-[#050508] border border-white/[0.08] rounded-2xl p-4 sm:p-5 space-y-3">
            <label className="block text-[11px] uppercase tracking-[0.16em] text-[#92929E] font-semibold">
              Tallas disponibles <span className="text-[#D946EF]">*</span>
            </label>
            <div className="flex flex-wrap gap-2">
              {Array.from(new Set([...STANDARD_SIZES, ...sizes])).map((sz) => {
                const selected = sizes.includes(sz);
                return (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => toggleSize(sz)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
                      selected
                        ? 'btn-violet-glow border-[#D946EF]/50 text-white'
                        : 'bg-[#101018] border-white/10 text-[#D0D0D8] hover:border-[#A020F0]/60 hover:text-white'
                    }`}
                  >
                    {sz}
                  </button>
                );
              })}
            </div>

            <div className="flex gap-2 pt-1">
              <input
                type="text"
                value={customSize}
                onChange={(e) => setCustomSize(e.target.value)}
                placeholder="Otra talla (ej. 2XL)"
                className="flex-1 bg-[#101018] border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white placeholder-[#92929E] focus:outline-none focus:border-[#A020F0]"
              />
              <button
                type="button"
                onClick={handleAddCustomSize}
                className="px-4 py-2 rounded-xl bg-[#101018] border border-white/15 text-xs font-semibold text-[#E5C995] hover:border-[#A020F0] cursor-pointer inline-flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                Agregar
              </button>
            </div>
          </div>

          {/* Colors */}
          <div className="bg-[#050508] border border-white/[0.08] rounded-2xl p-4 sm:p-5 space-y-3">
            <label className="block text-[11px] uppercase tracking-[0.16em] text-[#92929E] font-semibold">
              Colores disponibles
            </label>

            <div className="flex flex-wrap gap-2">
              {COLOR_PRESETS.map((preset) => {
                const active = colors.some(
                  (c) => c.name.toLowerCase() === preset.name.toLowerCase()
                );
                return (
                  <button
                    key={preset.name}
                    type="button"
                    onClick={() => togglePresetColor(preset)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-xs transition-all cursor-pointer ${
                      active
                        ? 'border-[#A020F0] bg-[#A020F0]/20 text-white font-semibold shadow-[0_0_12px_rgba(160,32,240,0.3)]'
                        : 'border-white/10 bg-[#101018] text-[#D0D0D8] hover:border-[#A020F0]/50 hover:text-white'
                    }`}
                  >
                    <span
                      className="w-3 h-3 rounded-full border border-white/25"
                      style={{ backgroundColor: preset.hex }}
                    />
                    <span>{preset.name}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <input
                type="color"
                value={customColorHex}
                onChange={(e) => setCustomColorHex(e.target.value)}
                className="w-9 h-9 rounded-lg border border-white/15 cursor-pointer bg-[#101018] p-0.5"
                title="Elegir color"
              />
              <input
                type="text"
                value={customColorName}
                onChange={(e) => setCustomColorName(e.target.value)}
                placeholder="Otro color (ej. Coral)"
                className="flex-1 min-w-[140px] bg-[#101018] border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white placeholder-[#92929E] focus:outline-none focus:border-[#A020F0]"
              />
              <button
                type="button"
                onClick={handleAddCustomColor}
                className="px-4 py-2 rounded-xl bg-[#101018] border border-white/15 text-xs font-semibold text-[#E5C995] hover:border-[#A020F0] cursor-pointer inline-flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                Agregar color
              </button>
            </div>
          </div>

          {/* Multi-photo Upload */}
          <div className="bg-[#050508] border border-[#A020F0]/35 rounded-2xl p-4 sm:p-5 space-y-4 shadow-[0_0_24px_rgba(160,32,240,0.12)]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <label className="block text-[11px] uppercase tracking-[0.16em] text-[#BC72FF] font-semibold">
                  Fotografías del producto <span className="text-[#D946EF]">*</span>
                </label>
                <p className="text-xs text-[#92929E] mt-0.5">
                  Puedes subir varias fotos desde tu celular o PC (JPG, PNG o WebP).
                </p>
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                onChange={handleFilesSelected}
                className="hidden"
              />

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={uploadingCount > 0}
                className="btn-violet-glow rounded-full inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs uppercase tracking-wider font-semibold cursor-pointer border border-[#D946EF]/40"
              >
                {uploadingCount > 0 ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Subiendo ({uploadingCount})...</span>
                  </>
                ) : (
                  <>
                    <Upload className="w-4 h-4" />
                    <span>Subir Fotografías</span>
                  </>
                )}
              </button>
            </div>

            {images.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {images.map((img, idx) => (
                  <div
                    key={`${img.imageUrl}-${idx}`}
                    className={`relative rounded-2xl overflow-hidden border-2 bg-[#101018] transition-all ${
                      img.isPrimary
                        ? 'border-[#A020F0] shadow-[0_0_18px_rgba(160,32,240,0.35)]'
                        : 'border-white/10'
                    }`}
                  >
                    <div className="aspect-[3/4]">
                      <img
                        src={img.imageUrl}
                        alt={`Foto ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {img.isPrimary && (
                      <span className="absolute top-2 left-2 bg-gradient-to-r from-[#A020F0] to-[#D946EF] text-white text-[9px] uppercase tracking-wider px-2.5 py-0.5 rounded-full font-semibold shadow-[0_0_10px_rgba(160,32,240,0.6)]">
                        Principal
                      </span>
                    )}

                    <div className="p-1.5 flex items-center justify-between gap-1 bg-[#0B0B12] border-t border-white/[0.08]">
                      <button
                        type="button"
                        onClick={() => handleSetPrimary(idx)}
                        className={`p-1.5 rounded-lg text-xs cursor-pointer bg-transparent border-none ${
                          img.isPrimary
                            ? 'text-[#C5A572]'
                            : 'text-[#92929E] hover:text-[#E5C995]'
                        }`}
                        title="Marcar como foto principal"
                      >
                        <Star className={`w-3.5 h-3.5 ${img.isPrimary ? 'fill-[#C5A572]' : ''}`} />
                      </button>

                      <div className="flex items-center gap-0.5">
                        <button
                          type="button"
                          onClick={() => handleMoveImage(idx, -1)}
                          disabled={idx === 0}
                          className="p-1 text-[#92929E] hover:text-white disabled:opacity-30 cursor-pointer bg-transparent border-none"
                          title="Mover antes"
                        >
                          <ArrowLeft className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleMoveImage(idx, 1)}
                          disabled={idx === images.length - 1}
                          className="p-1 text-[#92929E] hover:text-white disabled:opacity-30 cursor-pointer bg-transparent border-none"
                          title="Mover después"
                        >
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleRemoveImage(idx)}
                        className="p-1.5 rounded-lg text-[#D946EF] hover:bg-[#D946EF]/15 cursor-pointer bg-transparent border-none"
                        title="Quitar fotografía"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full border border-dashed border-[#A020F0]/50 hover:border-[#D946EF] bg-[#101018]/70 hover:bg-[#101018] rounded-2xl p-8 text-center text-xs text-[#D0D0D8] transition-all cursor-pointer flex flex-col items-center gap-2"
              >
                <ImagePlus className="w-7 h-7 text-[#BC72FF]" />
                <span>Toca aquí para seleccionar o tomar fotografías de la prenda</span>
              </button>
            )}
          </div>

          {/* Visibility & Featured Toggles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setIsPublished((v) => !v)}
              className={`p-4 rounded-2xl border text-left flex items-center justify-between cursor-pointer transition-all ${
                isPublished
                  ? 'bg-[#101018] border-[#A020F0]/60 shadow-[0_0_16px_rgba(160,32,240,0.18)]'
                  : 'bg-[#050508] border-white/10'
              }`}
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-white">
                  {isPublished ? 'Publicado en tienda' : 'Oculto al público'}
                </p>
                <p className="text-[11px] text-[#92929E] mt-0.5">
                  {isPublished
                    ? 'Visible para todas las clientas'
                    : 'Guardado solo en administración'}
                </p>
              </div>
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center ${
                  isPublished
                    ? 'bg-gradient-to-r from-[#A020F0] to-[#D946EF] text-white'
                    : 'bg-[#1B1B25] text-[#92929E]'
                }`}
              >
                <Check className="w-3.5 h-3.5" />
              </div>
            </button>

            <button
              type="button"
              onClick={() => setIsFeatured((v) => !v)}
              className={`p-4 rounded-2xl border text-left flex items-center justify-between cursor-pointer transition-all ${
                isFeatured
                  ? 'bg-[#101018] border-[#C5A572]/60 shadow-[0_0_16px_rgba(197,165,114,0.15)]'
                  : 'bg-[#050508] border-white/10'
              }`}
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-white">
                  Producto destacado
                </p>
                <p className="text-[11px] text-[#92929E] mt-0.5">
                  Priorizado en la portada de inicio
                </p>
              </div>
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center ${
                  isFeatured ? 'bg-[#C5A572] text-[#050508]' : 'bg-[#1B1B25] text-[#92929E]'
                }`}
              >
                <Star className="w-3.5 h-3.5" />
              </div>
            </button>
          </div>

          {/* Submit */}
          <div className="flex flex-col sm:flex-row justify-end gap-3 pt-3 border-t border-white/[0.08]">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3.5 rounded-full border border-white/15 bg-[#101018] text-xs uppercase tracking-wider font-semibold text-[#D0D0D8] hover:border-[#A020F0] hover:text-white cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={saving || uploadingCount > 0}
              className="btn-violet-glow px-8 py-3.5 rounded-full text-xs uppercase tracking-[0.16em] font-semibold cursor-pointer flex items-center justify-center gap-2 border border-[#D946EF]/40"
            >
              {saving ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Guardando...</span>
                </>
              ) : (
                <span>{productToEdit ? 'Guardar Cambios' : 'Registrar Producto'}</span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
