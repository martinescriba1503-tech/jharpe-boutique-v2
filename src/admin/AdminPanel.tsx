import React, { useState, useEffect, useMemo } from 'react';
import { AdminProfile, AdminRole, isSupabaseConfigured } from '../lib/supabase';
import { Product } from '../types';
import {
  fetchAdminProducts,
  createProduct,
  updateProduct,
  toggleProductPublished,
  deleteProduct,
  ProductUpsertInput,
} from '../services/productService';
import {
  signOutAdmin,
  fetchAuthorizedProfiles,
  updateAdminRole,
} from '../services/authService';
import { ProductFormModal } from './ProductFormModal';
import {
  Plus,
  Search,
  Edit3,
  Eye,
  EyeOff,
  Trash2,
  LogOut,
  ExternalLink,
  Package,
  CheckCircle2,
  AlertTriangle,
  Loader2,
  Users,
  X,
} from 'lucide-react';

interface AdminPanelProps {
  profile: AdminProfile;
  categories: string[];
  onSignOut: () => void;
  onGoToStore: () => void;
  onCatalogChanged: () => Promise<void>;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  profile,
  categories,
  onSignOut,
  onGoToStore,
  onCatalogChanged,
}) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'published' | 'hidden'>('all');
  const [categoryFilter, setCategoryFilter] = useState('Todos');

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [confirmDeleteProduct, setConfirmDeleteProduct] = useState<Product | null>(null);
  const [actionLoadingId, setActionLoadingId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null
  );

  // Team management modal (Owner only)
  const [isTeamOpen, setIsTeamOpen] = useState(false);
  const [teamProfiles, setTeamProfiles] = useState<AdminProfile[]>([]);
  const [teamLoading, setTeamLoading] = useState(false);

  const canDelete = profile.role === 'propietaria' || profile.role === 'administrador';
  const isOwner = profile.role === 'propietaria';

  const loadProducts = async () => {
    setLoading(true);
    try {
      const list = await fetchAdminProducts();
      setProducts(list);
    } catch (err: any) {
      setFeedback({
        type: 'error',
        text: err?.message || 'Error al cargar los productos.',
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const showSuccess = (text: string) => {
    setFeedback({ type: 'success', text });
    setTimeout(() => setFeedback(null), 4500);
  };

  const handleOpenTeam = async () => {
    setIsTeamOpen(true);
    setTeamLoading(true);
    try {
      const list = await fetchAuthorizedProfiles();
      setTeamProfiles(list);
    } catch (err: any) {
      setFeedback({ type: 'error', text: err?.message || 'Error al cargar equipo.' });
    } finally {
      setTeamLoading(false);
    }
  };

  const handleChangeRole = async (targetId: string, nextRole: AdminRole) => {
    try {
      await updateAdminRole(targetId, nextRole);
      setTeamProfiles((prev) =>
        prev.map((m) => (m.id === targetId ? { ...m, role: nextRole } : m))
      );
      showSuccess('Permiso de usuario actualizado.');
    } catch (err: any) {
      setFeedback({ type: 'error', text: err?.message || 'Error al actualizar permiso.' });
    }
  };

  const handleSaveProduct = async (
    input: ProductUpsertInput,
    editingId?: string
  ) => {
    if (editingId) {
      await updateProduct(editingId, input, profile.id);
      showSuccess(`"${input.name}" actualizado correctamente.`);
    } else {
      await createProduct(input, profile.id);
      showSuccess(`"${input.name}" registrado y publicado.`);
    }
    await loadProducts();
    await onCatalogChanged();
  };

  const handleToggleVisibility = async (product: Product) => {
    const nextPublished = product.isPublished === false;
    setActionLoadingId(product.id);
    try {
      await toggleProductPublished(product.id, nextPublished, profile.id);
      showSuccess(
        nextPublished
          ? `"${product.name}" ahora está publicado en la tienda.`
          : `"${product.name}" quedó oculto al público.`
      );
      await loadProducts();
      await onCatalogChanged();
    } catch (err: any) {
      setFeedback({ type: 'error', text: err?.message || 'Error al actualizar estado.' });
    } finally {
      setActionLoadingId(null);
    }
  };

  const handleConfirmDelete = async () => {
    if (!confirmDeleteProduct) return;
    setActionLoadingId(confirmDeleteProduct.id);
    try {
      await deleteProduct(confirmDeleteProduct.id);
      showSuccess(`"${confirmDeleteProduct.name}" fue eliminado.`);
      setConfirmDeleteProduct(null);
      await loadProducts();
      await onCatalogChanged();
    } catch (err: any) {
      setFeedback({ type: 'error', text: err?.message || 'Error al eliminar.' });
    } finally {
      setActionLoadingId(null);
    }
  };

  const handleLogout = async () => {
    await signOutAdmin();
    onSignOut();
  };

  const stats = useMemo(() => {
    const total = products.length;
    const published = products.filter((p) => p.isPublished !== false).length;
    const hidden = total - published;
    const featured = products.filter((p) => p.isFeatured).length;
    return { total, published, hidden, featured };
  }, [products]);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const isPub = p.isPublished !== false;
      if (statusFilter === 'published' && !isPub) return false;
      if (statusFilter === 'hidden' && isPub) return false;
      if (categoryFilter !== 'Todos' && p.category.toLowerCase() !== categoryFilter.toLowerCase()) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        return (
          p.name.toLowerCase().includes(q) ||
          p.refCode.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [products, statusFilter, categoryFilter, searchQuery]);

  return (
    <div className="min-h-screen bg-[#050508] text-white font-sans relative overflow-x-hidden">
      {/* Subtle Ambient Light */}
      <div className="pointer-events-none fixed -top-24 right-1/4 w-[420px] h-[240px] rounded-full bg-[#A020F0]/12 blur-[120px]" />

      {/* Topbar */}
      <header className="sticky top-0 z-30 bg-[#050508]/92 backdrop-blur-xl border-b border-white/[0.08] px-4 sm:px-8 py-4 shadow-[0_8px_30px_-10px_rgba(160,32,240,0.2)]">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="font-editorial text-xl sm:text-2xl tracking-[0.26em] uppercase text-white flex items-center gap-2">
              <span>JHARPE</span>
              <span className="text-[#BC72FF] text-xs font-sans tracking-[0.2em] px-2.5 py-0.5 rounded-full bg-[#A020F0]/15 border border-[#A020F0]/40">
                Admin
              </span>
            </span>
            <p className="text-[11px] text-[#92929E] mt-0.5">
              Sesión:{' '}
              <strong className="text-white">{profile.full_name || profile.email}</strong> · Rol:{' '}
              <span className="uppercase text-[#C5A572] font-semibold">{profile.role}</span>
            </p>
          </div>

          <div className="flex items-center gap-2 sm:gap-2.5">
            {isOwner && (
              <button
                onClick={handleOpenTeam}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/10 bg-[#101018] hover:border-[#A020F0] hover:text-[#BC72FF] text-[11px] uppercase tracking-wider font-medium text-[#D0D0D8] transition-all cursor-pointer"
              >
                <Users className="w-3.5 h-3.5 text-[#C5A572]" />
                <span className="hidden sm:inline">Equipo</span>
              </button>
            )}

            <button
              onClick={onGoToStore}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#C5A572]/40 bg-[#101018] hover:bg-[#C5A572]/15 text-[#E5C995] text-[11px] uppercase tracking-wider font-medium transition-all cursor-pointer"
            >
              <ExternalLink className="w-3.5 h-3.5 text-[#C5A572]" />
              <span>Ver tienda</span>
            </button>

            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/10 bg-[#101018] hover:border-[#D946EF]/60 hover:text-white text-[11px] uppercase tracking-wider font-medium text-[#92929E] transition-all cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Salir</span>
            </button>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 py-8 space-y-7">
        {/* Feedback banner */}
        {feedback && (
          <div
            className={`p-4 rounded-2xl border flex items-center gap-2.5 text-xs font-medium ${
              feedback.type === 'success'
                ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-200'
                : 'bg-[#D946EF]/15 border-[#D946EF]/50 text-[#F5D0FE]'
            }`}
          >
            {feedback.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            ) : (
              <AlertTriangle className="w-4 h-4 text-[#D946EF] shrink-0" />
            )}
            <span>{feedback.text}</span>
          </div>
        )}

        {/* Helpful migration banner when connected to Supabase with empty catalog */}
        {!loading && isSupabaseConfigured && products.length === 0 && (
          <div className="p-5 rounded-2xl bg-[#0B0B12] border border-[#A020F0]/45 text-xs space-y-2">
            <p className="font-semibold text-[#C5A572] uppercase tracking-wider">
              Base de datos Supabase conectada y vacía
            </p>
            <p className="text-[#D0D0D8] leading-relaxed">
              Ejecuta{' '}
              <code className="bg-[#101018] px-1.5 py-0.5 rounded border border-white/10 text-[#BC72FF]">
                npm run migrate:supabase
              </code>{' '}
              en tu terminal para importar los 197 vestidos actuales y sus fotos antes de agregar nuevos productos, o comienza creando tu primera prenda nueva aquí.
            </p>
          </div>
        )}

        {/* Dashboard Summary Cards */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
          <div className="bg-[#0B0B12] border border-white/[0.08] rounded-2xl p-4 sm:p-5">
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#92929E] font-semibold">
              Total de prendas
            </span>
            <p className="font-editorial text-3xl text-white mt-1 tabular-nums">{stats.total}</p>
          </div>

          <div className="bg-[#0B0B12] border border-white/[0.08] rounded-2xl p-4 sm:p-5">
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#BC72FF] font-semibold">
              Publicados
            </span>
            <p className="font-editorial text-3xl text-white mt-1 tabular-nums">
              {stats.published}
            </p>
          </div>

          <div className="bg-[#0B0B12] border border-white/[0.08] rounded-2xl p-4 sm:p-5">
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#92929E] font-semibold">
              Ocultos
            </span>
            <p className="font-editorial text-3xl text-white mt-1 tabular-nums">{stats.hidden}</p>
          </div>

          <div className="bg-[#0B0B12] border border-[#C5A572]/30 rounded-2xl p-4 sm:p-5">
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#C5A572] font-semibold">
              Destacados
            </span>
            <p className="font-editorial text-3xl text-white mt-1 tabular-nums">
              {stats.featured}
            </p>
          </div>
        </section>

        {/* Actions & Filters Bar */}
        <section className="bg-[#0B0B12] border border-white/[0.08] rounded-3xl p-4 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h1 className="font-editorial text-2xl sm:text-3xl text-white font-normal">
                Catálogo de <span className="italic text-[#BC72FF] font-light">Prendas</span>
              </h1>
              <p className="text-xs text-[#92929E] mt-0.5">
                Sube nuevos vestidos, edita precios o controla qué prendas se muestran en la tienda.
              </p>
            </div>

            <button
              onClick={() => {
                setEditingProduct(null);
                setIsFormOpen(true);
              }}
              className="btn-violet-glow rounded-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-[11px] uppercase tracking-[0.2em] font-semibold cursor-pointer border border-[#D946EF]/40"
            >
              <Plus className="w-4 h-4" />
              <span>Nuevo Vestido / Prenda</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-white/[0.08]">
            <div className="relative">
              <input
                type="text"
                placeholder="Buscar nombre o código..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#101018] border border-white/10 rounded-full pl-9 pr-4 py-2.5 text-xs text-white placeholder-[#92929E] focus:outline-none focus:border-[#A020F0]"
              />
              <Search className="w-3.5 h-3.5 text-[#BC72FF] absolute left-3.5 top-1/2 -translate-y-1/2" />
            </div>

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="bg-[#101018] border border-white/10 rounded-full px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#A020F0]"
            >
              {categories.map((c) => (
                <option key={c} value={c} className="bg-[#0B0B12] text-white">
                  {c === 'Todos' ? 'Todas las categorías' : c}
                </option>
              ))}
            </select>

            <div className="flex gap-1 bg-[#101018] border border-white/10 rounded-full p-1">
              {(
                [
                  { id: 'all', label: 'Todos' },
                  { id: 'published', label: 'Publicados' },
                  { id: 'hidden', label: 'Ocultos' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setStatusFilter(tab.id)}
                  className={`flex-1 py-1.5 rounded-full text-[11px] uppercase tracking-wider font-medium transition-all cursor-pointer border-none ${
                    statusFilter === tab.id
                      ? 'btn-violet-glow text-white font-semibold'
                      : 'bg-transparent text-[#92929E] hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Product Grid */}
        {loading ? (
          <div className="py-20 text-center text-[#92929E] flex flex-col items-center gap-3">
            <Loader2 className="w-6 h-6 animate-spin text-[#BC72FF]" />
            <span className="text-xs uppercase tracking-widest">Cargando catálogo...</span>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="bg-[#0B0B12] border border-white/[0.08] rounded-3xl p-12 text-center space-y-3">
            <Package className="w-8 h-8 text-[#BC72FF] mx-auto" />
            <p className="font-editorial text-2xl text-white">No hay productos para mostrar</p>
            <p className="text-xs text-[#92929E]">
              Agrega una nueva prenda o ajusta los filtros de búsqueda.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredProducts.map((product) => {
              const isPublished = product.isPublished !== false;
              const busy = actionLoadingId === product.id;

              return (
                <div
                  key={product.id}
                  className={`card-obsidian rounded-2xl p-4 flex flex-col justify-between gap-4 ${
                    isPublished
                      ? 'border-white/[0.08]'
                      : 'border-[#C5A572]/40 bg-[#101018]/90'
                  }`}
                >
                  <div className="flex gap-3.5">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-20 h-28 object-cover rounded-xl border border-white/10 shrink-0 bg-[#101018]"
                    />
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`text-[9px] uppercase tracking-[0.16em] px-2.5 py-0.5 rounded-full font-semibold ${
                            isPublished
                              ? 'bg-[#A020F0]/20 text-[#BC72FF] border border-[#A020F0]/40'
                              : 'bg-[#C5A572]/15 text-[#E5C995] border border-[#C5A572]/40'
                          }`}
                        >
                          {isPublished ? 'Publicado' : 'Oculto'}
                        </span>
                        <span className="text-[10px] text-[#92929E] font-mono truncate">
                          {product.refCode}
                        </span>
                      </div>

                      <h3 className="font-serif text-lg text-white font-medium truncate">
                        {product.name}
                      </h3>
                      <p className="text-[11px] uppercase tracking-wider text-[#BC72FF] font-semibold">
                        {product.category}
                      </p>
                      <p className="text-sm font-semibold text-white tabular-nums">
                        S/ {product.price.toFixed(2)}
                      </p>
                      <p className="text-[11px] text-[#92929E] truncate">
                        Tallas: {product.availableSizes.map((s) => s.split('/')[0].trim()).join(', ')}
                      </p>
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/[0.08]">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingProduct(product);
                        setIsFormOpen(true);
                      }}
                      disabled={busy}
                      className="py-2 px-2.5 rounded-full border border-white/10 bg-[#101018] hover:border-[#A020F0] hover:text-[#BC72FF] text-white text-[11px] font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Editar</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleToggleVisibility(product)}
                      disabled={busy}
                      className="py-2 px-2.5 rounded-full border border-white/10 bg-[#101018] hover:border-[#C5A572] hover:text-[#E5C995] text-white text-[11px] font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      {isPublished ? (
                        <>
                          <EyeOff className="w-3.5 h-3.5" />
                          <span>Ocultar</span>
                        </>
                      ) : (
                        <>
                          <Eye className="w-3.5 h-3.5 text-[#BC72FF]" />
                          <span>Publicar</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setConfirmDeleteProduct(product)}
                      disabled={busy || !canDelete}
                      title={
                        canDelete
                          ? 'Eliminar producto'
                          : 'Solo Propietaria o Administrador puede eliminar'
                      }
                      className="py-2 px-2.5 rounded-full border border-[#D946EF]/30 bg-[#D946EF]/10 hover:bg-[#D946EF]/25 text-[#F5D0FE] text-[11px] font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer disabled:opacity-40"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Eliminar</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* Create / Edit Modal */}
      <ProductFormModal
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setEditingProduct(null);
        }}
        productToEdit={editingProduct}
        categories={categories}
        onSave={handleSaveProduct}
      />

      {/* Team Modal (Owner Only) */}
      {isTeamOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#050508]/80 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setIsTeamOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#0B0B12] text-white border border-white/[0.12] rounded-3xl p-6 sm:p-8 max-w-lg w-full space-y-5 shadow-[0_24px_70px_-15px_rgba(160,32,240,0.3)]"
          >
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
              <div>
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#C5A572] font-semibold block">
                  Multiusuario
                </span>
                <h3 className="font-editorial text-2xl text-white">Equipo Autorizado</h3>
              </div>
              <button
                type="button"
                onClick={() => setIsTeamOpen(false)}
                className="p-2 rounded-full text-[#92929E] hover:text-white cursor-pointer bg-transparent border-none"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {teamLoading ? (
              <div className="py-8 text-center text-xs text-[#92929E]">Cargando usuarios...</div>
            ) : (
              <div className="divide-y divide-white/[0.08] max-h-72 overflow-y-auto">
                {teamProfiles.map((member) => (
                  <div key={member.id} className="py-3 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-white truncate">
                        {member.full_name || member.email}
                      </p>
                      <p className="text-xs text-[#92929E] truncate">{member.email}</p>
                    </div>
                    <select
                      value={member.role}
                      disabled={member.id === profile.id}
                      onChange={(e) =>
                        handleChangeRole(member.id, e.target.value as AdminRole)
                      }
                      className="bg-[#101018] border border-white/15 rounded-xl px-2.5 py-1.5 text-xs text-white uppercase tracking-wider disabled:opacity-60 focus:outline-none focus:border-[#A020F0]"
                    >
                      <option value="propietaria" className="bg-[#0B0B12]">
                        Propietaria
                      </option>
                      <option value="administrador" className="bg-[#0B0B12]">
                        Administrador
                      </option>
                      <option value="editor" className="bg-[#0B0B12]">
                        Editor
                      </option>
                    </select>
                  </div>
                ))}
              </div>
            )}

            <p className="text-[11px] text-[#D0D0D8] bg-[#101018] p-3.5 rounded-2xl border border-white/[0.08] leading-relaxed">
              Para dar acceso a una nueva persona, créala en{' '}
              <strong className="text-white">Supabase → Authentication → Users</strong> y agrega su correo en la tabla{' '}
              <code className="font-mono text-[#BC72FF]">profiles</code>. El registro público está desactivado por seguridad.
            </p>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {confirmDeleteProduct && (
        <div
          className="fixed inset-0 z-50 bg-[#050508]/80 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setConfirmDeleteProduct(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#0B0B12] text-white border border-white/[0.12] rounded-3xl p-6 sm:p-8 max-w-md w-full space-y-5 shadow-[0_24px_70px_-15px_rgba(217,70,239,0.28)]"
          >
            <div className="flex items-center gap-3 text-[#D946EF]">
              <AlertTriangle className="w-6 h-6 shrink-0" />
              <h3 className="font-editorial text-2xl text-white">Confirmar eliminación</h3>
            </div>
            <p className="text-sm text-[#D0D0D8] leading-relaxed">
              ¿Estás segura de eliminar{' '}
              <strong className="text-white">{confirmDeleteProduct.name}</strong>? Si solo deseas retirarlo temporalmente de la tienda, puedes usar{' '}
              <strong className="text-[#E5C995]">Ocultar</strong>.
            </p>
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setConfirmDeleteProduct(null)}
                className="px-5 py-2.5 rounded-full border border-white/15 bg-[#101018] text-xs uppercase tracking-wider font-semibold text-[#D0D0D8] hover:text-white cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                disabled={actionLoadingId === confirmDeleteProduct.id}
                className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#A020F0] to-[#D946EF] text-white text-xs uppercase tracking-wider font-semibold cursor-pointer disabled:opacity-50 border-none"
              >
                {actionLoadingId === confirmDeleteProduct.id ? 'Eliminando...' : 'Sí, eliminar'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
