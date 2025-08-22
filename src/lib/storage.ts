"use client";
import { set, get, del, keys, update } from "idb-keyval";

export type BookMeta = {
  id: string;
  title: string;
  author?: string;
  createdAt: number;
  coverDataUrl?: string;
  lastLocation?: string;
};

const BOOK_PREFIX = "book:";
const META_PREFIX = "meta:";

export async function saveBookBlob(id: string, blob: Blob) {
  await set(BOOK_PREFIX + id, blob);
}

export async function getBookBlob(id: string): Promise<Blob | undefined> {
  return get(BOOK_PREFIX + id);
}

export async function deleteBook(id: string) {
  await del(BOOK_PREFIX + id);
  await del(META_PREFIX + id);
}

export async function listBooks(): Promise<BookMeta[]> {
  const allKeys = await keys();
  const metas: BookMeta[] = [];
  for (const k of allKeys) {
    if (typeof k === "string" && k.startsWith(META_PREFIX)) {
      const meta = (await get(k)) as BookMeta | undefined;
      if (meta) metas.push(meta);
    }
  }
  metas.sort((a, b) => b.createdAt - a.createdAt);
  return metas;
}

export async function saveMeta(meta: BookMeta) {
  await set(META_PREFIX + meta.id, meta);
}

export async function getMeta(id: string): Promise<BookMeta | undefined> {
  return get(META_PREFIX + id);
}

export async function updateLastLocation(id: string, cfi: string) {
  await update(META_PREFIX + id, (meta: BookMeta | undefined) => {
    if (!meta) return meta;
    return { ...meta, lastLocation: cfi };
  });
}
