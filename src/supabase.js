import { createClient } from "@supabase/supabase-js";

export const supabase = createClient(
  "https://ytkydqguohgcjecwzngh.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inl0a3lkcWd1b2hnY2plY3d6bmdoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk2MTg0NzIsImV4cCI6MjA5NTE5NDQ3Mn0.pgcoxXM8dWUd9mJ2i6utgoVvnfdXDGLKxf3JWO87dVQ"
);

export async function uploadImage(file) {
  const ext = file.name.split(".").pop();
  const path = `${crypto.randomUUID()}.${ext}`;
  const { error } = await supabase.storage.from("feature-images").upload(path, file, { upsert: false });
  if (error) throw error;
  const { data } = supabase.storage.from("feature-images").getPublicUrl(path);
  return { path, url: data.publicUrl };
}
