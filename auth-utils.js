import { supabase } from "./supabase-client.js";

export async function getUsuarioActual() {
  const { data } = await supabase.auth.getUser();
  return data.user || null;
}

export async function login(email, password) {
  return await supabase.auth.signInWithPassword({ email, password });
}

export async function registro(email, password) {
  return await supabase.auth.signUp({ email, password });
}

export async function logout() {
  await supabase.auth.signOut();
}
