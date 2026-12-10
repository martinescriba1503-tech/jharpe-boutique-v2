import React, { useState, useEffect } from 'react';
import { isSupabaseConfigured, AdminProfile, supabase } from '../lib/supabase';
import {
  signInAdmin,
  requestPasswordReset,
  updateAdminPassword,
  getCurrentAdminProfile,
} from '../services/authService';
import {
  Lock,
  ArrowLeft,
  Eye,
  EyeOff,
  AlertCircle,
  CheckCircle2,
  KeyRound,
  Mail,
} from 'lucide-react';

interface AdminLoginProps {
  onLoginSuccess: (profile: AdminProfile) => void;
  onBackToStore: () => void;
}

type AuthMode = 'login' | 'forgot' | 'recovery';

export const AdminLogin: React.FC<AdminLoginProps> = ({
  onLoginSuccess,
  onBackToStore,
}) => {
  const [mode, setMode] = useState<AuthMode>(() => {
    const hash = window.location.hash || '';
    const search = window.location.search || '';
    return hash.includes('type=recovery') || search.includes('type=recovery')
      ? 'recovery'
      : 'login';
  });

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!supabase) return;
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'PASSWORD_RECOVERY') {
        setMode('recovery');
        setError(null);
        setSuccessMsg(null);
      }
    });
    return () => subscription.unsubscribe();
  }, []);

  const handleSubmitLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      setError('Ingresa tu correo electrónico y contraseña.');
      return;
    }

    setLoading(true);
    setError(null);
    setSuccessMsg(null);
    const result = await signInAdmin(email, password);
    setLoading(false);

    if (result.error || !result.profile) {
      setError(result.error || 'No se pudo iniciar sesión.');
      return;
    }

    onLoginSuccess(result.profile);
  };

  const handleForgotSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setError('Ingresa el correo electrónico autorizado.');
      return;
    }

    setLoading(true);
    setError(null);
    setSuccessMsg(null);
    const res = await requestPasswordReset(email);
    setLoading(false);

    if (res.error) {
      setError(res.error);
      return;
    }

    setSuccessMsg(
      'Te enviamos un enlace de recuperación a tu correo electrónico. Revisa tu bandeja de entrada o spam.'
    );
  };

  const handleRecoverySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword.length < 6) {
      setError('La nueva contraseña debe tener al menos 6 caracteres.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('Las contraseñas no coinciden.');
      return;
    }

    setLoading(true);
    setError(null);
    setSuccessMsg(null);

    const res = await updateAdminPassword(newPassword);
    if (res.error) {
      setLoading(false);
      setError(res.error);
      return;
    }

    const profile = await getCurrentAdminProfile();
    setLoading(false);

    if (profile) {
      onLoginSuccess(profile);
    } else {
      setMode('login');
      setPassword('');
      setSuccessMsg('Contraseña actualizada correctamente. Inicia sesión con tu nueva clave.');
    }
  };

  return (
    <div className="min-h-screen ambient-violet-silk text-white font-sans flex flex-col justify-center items-center px-4 py-12 relative overflow-hidden">
      {/* Subtle Ambient Light Blurs */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#A020F0]/20 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-[#D946EF]/15 blur-[120px]" />

      <div className="w-full max-w-md relative z-10">
        <button
          onClick={onBackToStore}
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#D0D0D8] hover:text-[#BC72FF] transition-colors mb-8 cursor-pointer bg-transparent border-none p-0"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Volver a la tienda</span>
        </button>

        <div className="bg-[#0B0B12]/95 backdrop-blur-xl border border-white/[0.12] rounded-3xl p-7 sm:p-10 shadow-[0_24px_70px_-15px_rgba(160,32,240,0.3)]">
          <div className="text-center mb-8">
            <div className="w-12 h-12 rounded-2xl bg-[#101018] border border-[#A020F0]/45 flex items-center justify-center mx-auto mb-4 text-[#BC72FF] shadow-[0_0_20px_rgba(160,32,240,0.35)]">
              {mode === 'login' ? (
                <Lock className="w-5 h-5" />
              ) : mode === 'forgot' ? (
                <Mail className="w-5 h-5" />
              ) : (
                <KeyRound className="w-5 h-5" />
              )}
            </div>

            <span className="font-editorial text-2xl tracking-[0.28em] uppercase text-white block mb-1">
              JHARPE
            </span>
            <span className="text-[10px] uppercase tracking-[0.28em] text-[#C5A572] font-semibold block mb-2">
              {mode === 'login'
                ? 'Acceso Administrativo'
                : mode === 'forgot'
                ? 'Recuperar Acceso'
                : 'Nueva Contraseña'}
            </span>
            <p className="text-xs text-[#92929E] leading-relaxed">
              {mode === 'login'
                ? 'Inicia sesión con tu cuenta autorizada para gestionar prendas, precios y fotografías.'
                : mode === 'forgot'
                ? 'Ingresa tu correo autorizado y te enviaremos un enlace para restablecer tu contraseña.'
                : 'Define una nueva contraseña segura para acceder al panel administrativo.'}
            </p>
          </div>

          {!isSupabaseConfigured && (
            <div className="mb-6 p-4 rounded-2xl bg-[#101018] border border-[#A020F0]/45 text-xs text-white space-y-2">
              <div className="flex items-center gap-2 font-semibold text-[#C5A572]">
                <AlertCircle className="w-4 h-4 text-[#C5A572] shrink-0" />
                <span>Conexión Supabase pendiente</span>
              </div>
              <p className="text-[#D0D0D8] leading-relaxed">
                Para activar el acceso multiusuario y guardado en la nube, configura{' '}
                <code className="bg-[#050508] px-1.5 py-0.5 rounded border border-white/15 text-[11px] text-[#BC72FF]">
                  VITE_SUPABASE_URL
                </code>{' '}
                y{' '}
                <code className="bg-[#050508] px-1.5 py-0.5 rounded border border-white/15 text-[11px] text-[#BC72FF]">
                  VITE_SUPABASE_ANON_KEY
                </code>{' '}
                en tu archivo <code className="font-mono">.env.local</code> y ejecuta{' '}
                <code className="font-mono">supabase/schema.sql</code>.
              </p>
            </div>
          )}

          {error && (
            <div className="mb-4 p-3 rounded-xl bg-[#D946EF]/15 border border-[#D946EF]/50 text-[#F5D0FE] text-xs">
              {error}
            </div>
          )}

          {successMsg && (
            <div className="mb-4 p-3 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-200 text-xs flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>{successMsg}</span>
            </div>
          )}

          {mode === 'login' && (
            <form onSubmit={handleSubmitLogin} className="space-y-4">
              <div>
                <label className="block text-[11px] uppercase tracking-[0.16em] text-[#92929E] font-semibold mb-1.5">
                  Correo electrónico
                </label>
                <input
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jharpeboutique@gmail.com"
                  disabled={!isSupabaseConfigured || loading}
                  className="w-full bg-[#101018] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-[#92929E] focus:outline-none focus:border-[#A020F0] disabled:opacity-60 transition-colors"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-[11px] uppercase tracking-[0.16em] text-[#92929E] font-semibold">
                    Contraseña
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setMode('forgot');
                      setError(null);
                      setSuccessMsg(null);
                    }}
                    className="text-[11px] text-[#C5A572] hover:text-[#E5C995] hover:underline cursor-pointer bg-transparent border-none p-0"
                  >
                    ¿Olvidaste tu contraseña?
                  </button>
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    disabled={!isSupabaseConfigured || loading}
                    className="w-full bg-[#101018] border border-white/10 rounded-xl pl-4 pr-11 py-3 text-sm text-white placeholder-[#92929E] focus:outline-none focus:border-[#A020F0] disabled:opacity-60 transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#92929E] hover:text-[#BC72FF] cursor-pointer p-1 bg-transparent border-none"
                    aria-label="Mostrar u ocultar contraseña"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={!isSupabaseConfigured || loading}
                className="btn-violet-glow w-full py-4 rounded-full text-xs uppercase tracking-[0.18em] font-semibold cursor-pointer border border-[#D946EF]/40 mt-2"
              >
                {loading ? 'Ingresando...' : 'Ingresar al Panel'}
              </button>
            </form>
          )}

          {mode === 'forgot' && (
            <form onSubmit={handleForgotSubmit} className="space-y-4">
              <div>
                <label className="block text-[11px] uppercase tracking-[0.16em] text-[#92929E] font-semibold mb-1.5">
                  Correo electrónico registrado
                </label>
                <input
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jharpeboutique@gmail.com"
                  disabled={!isSupabaseConfigured || loading}
                  className="w-full bg-[#101018] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-[#92929E] focus:outline-none focus:border-[#A020F0] disabled:opacity-60 transition-colors"
                />
              </div>

              <button
                type="submit"
                disabled={!isSupabaseConfigured || loading}
                className="btn-violet-glow w-full py-4 rounded-full text-xs uppercase tracking-[0.18em] font-semibold cursor-pointer border border-[#D946EF]/40"
              >
                {loading ? 'Enviando enlace...' : 'Enviar enlace de recuperación'}
              </button>

              <button
                type="button"
                onClick={() => {
                  setMode('login');
                  setError(null);
                  setSuccessMsg(null);
                }}
                className="w-full py-3 rounded-full border border-white/10 bg-[#101018] text-xs uppercase tracking-[0.16em] text-[#D0D0D8] hover:text-white cursor-pointer"
              >
                Volver a iniciar sesión
              </button>
            </form>
          )}

          {mode === 'recovery' && (
            <form onSubmit={handleRecoverySubmit} className="space-y-4">
              <div>
                <label className="block text-[11px] uppercase tracking-[0.16em] text-[#92929E] font-semibold mb-1.5">
                  Nueva contraseña
                </label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Mínimo 6 caracteres"
                  disabled={loading}
                  className="w-full bg-[#101018] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-[#92929E] focus:outline-none focus:border-[#A020F0]"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.16em] text-[#92929E] font-semibold mb-1.5">
                  Confirmar contraseña
                </label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Repite tu nueva contraseña"
                  disabled={loading}
                  className="w-full bg-[#101018] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-[#92929E] focus:outline-none focus:border-[#A020F0]"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-violet-glow w-full py-4 rounded-full text-xs uppercase tracking-[0.18em] font-semibold cursor-pointer border border-[#D946EF]/40"
              >
                {loading ? 'Actualizando...' : 'Guardar nueva contraseña'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
