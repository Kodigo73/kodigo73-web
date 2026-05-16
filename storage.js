import { supabase } from "./supabase-client.js";

export async function subirArchivo(ruta, archivo) {
  const { error } = await supabase.storage
    .from("media")
    .upload(ruta, archivo, { upsert: true });

  if (error) throw error;

  const { data } = supabase.storage.from("media").getPublicUrl(ruta);
  return data.publicUrl;
}
