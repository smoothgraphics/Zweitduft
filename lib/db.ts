import { neon } from "@neondatabase/serverless";

export function sql() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL fehlt");
  return neon(url);
}

export const hasDb = () => Boolean(process.env.DATABASE_URL);
