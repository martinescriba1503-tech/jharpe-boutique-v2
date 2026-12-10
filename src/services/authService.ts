import { supabase, isSupabaseConfigured, AdminProfile, AdminRole } from '../lib/supabase';

const ALLOWED_ADMIN_ROLES: AdminRole[] = ['propietaria', 'administrador', 'editor'];

function isAllowedAdminProfile(profile: unknown): profile is AdminProfile {
  if (!profile || typeof profile !== 'object') return false;
  const role = (profile as { role?: string }).role;
  return Boolean(role && ALLOWED_ADMIN_ROLES.includes(role as AdminRole));
}

export async function signInAdmin(email: string, password: string): Promise<{
  profile: AdminProfile | null;
  error: string | null;
}> {
  if (!isSupabaseConfigured || !supabase) {
    return {
      profile: null,
      error: 'Supabase aún no está configurado en las variables de entorno.',
    };
  }

  const { data, error } = await supabase.auth.signInWithPassword({
    email: email.trim(),
    password,
  });

  if (error || !data.user) {
    return {
      profile: null,
      error:
        error?.message === 'Invalid login credentials'
          ? 'Correo o contraseña incorrectos.'
          : error?.message || 'No se pudo iniciar sesión.',
    };
  }

  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('id, full_name, email, role, created_at')
    .eq('id', data.user.id)
    .single();

  if (profileError || !isAllowedAdminProfile(profile)) {
    await supabase.auth.signOut();
    return {
      profile: null,
      error: 'Tu usuario no tiene permisos administrativos asignados en JHARPE.',
    };
  }

  return { profile, error: null };
}

export async function requestPasswordReset(email: string): Promise<{ error: string | null }> {
  if (!isSupabaseConfigured || !supabase) {
    return { error: 'Supabase aún no está configurado.' };
  }

  const redirectTo = `${window.location.origin}/admin`;
  const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
    redirectTo,
  });

  if (error) {
    return { error: error.message || 'No se pudo enviar el correo de recuperación.' };
  }

  return { error: null };
}

export async function updateAdminPassword(newPassword: string): Promise<{ error: string | null }> {
  if (!isSupabaseConfigured || !supabase) {
    return { error: 'Supabase aún no está configurado.' };
  }

  const { error } = await supabase.auth.updateUser({ password: newPassword });
  if (error) {
    return { error: error.message || 'No se pudo actualizar la contraseña.' };
  }

  return { error: null };
}

export async function getCurrentAdminProfile(): Promise<AdminProfile | null> {
  if (!isSupabaseConfigured || !supabase) return null;

  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (!session?.user) return null;

  const { data: profile, error } = await supabase
    .from('profiles')
    .select('id, full_name, email, role, created_at')
    .eq('id', session.user.id)
    .single();

  if (error || !isAllowedAdminProfile(profile)) {
    return null;
  }

  return profile;
}

export async function signOutAdmin(): Promise<void> {
  if (!supabase) return;
  await supabase.auth.signOut();
}

export async function fetchAuthorizedProfiles(): Promise<AdminProfile[]> {
  if (!isSupabaseConfigured || !supabase) return [];
  const { data, error } = await supabase
    .from('profiles')
    .select('id, full_name, email, role, created_at')
    .order('created_at', { ascending: true });

  if (error) {
    throw new Error(`No se pudo cargar el equipo autorizado: ${error.message}`);
  }
  return (data || []) as AdminProfile[];
}

export async function updateAdminRole(
  profileId: string,
  role: AdminProfile['role']
): Promise<void> {
  if (!isSupabaseConfigured || !supabase) return;
  const { error } = await supabase
    .from('profiles')
    .update({ role })
    .eq('id', profileId);

  if (error) {
    throw new Error(`No se pudo actualizar el rol: ${error.message}`);
  }
}
