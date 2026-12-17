import { put, get } from "@vercel/blob";
import fs from "fs/promises";
import path from "path";

/**
 * File storage for uploads.
 *
 * On Vercel the server's disk is wiped between requests, so uploads go to Vercel Blob:
 *  - gg-media (public store, BLOB_READ_WRITE_TOKEN): team photos and media library files.
 *  - gg-student-docs (private store, DOCS_STORE_ID): student documents, only readable by
 *    logged-in staff through /api/admin/documents.
 * When those settings are absent (local development) files are written to public/uploads as before.
 */

const LOCAL_UPLOAD_DIR = path.join(process.cwd(), "public", "uploads");
const DOCS_PREFIX = "student-documents/";

/** Saves a publicly viewable file and returns the URL to store in the database. */
export async function savePublicFile(pathname: string, data: Buffer, contentType: string): Promise<string> {
  const token = process.env.BLOB_READ_WRITE_TOKEN;
  if (token) {
    const blob = await put(`uploads/${pathname}`, data, {
      access: "public",
      contentType,
      addRandomSuffix: false,
      token,
    });
    return blob.url;
  }

  const filePath = path.join(LOCAL_UPLOAD_DIR, pathname);
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, data);
  return `/uploads/${pathname}`;
}

/** Saves a private student document and returns the staff-only URL to store in the database. */
export async function saveStudentDocument(pathname: string, data: Buffer, contentType: string): Promise<string> {
  const storeId = process.env.DOCS_STORE_ID;
  if (storeId) {
    await put(`${DOCS_PREFIX}${pathname}`, data, {
      access: "private",
      contentType,
      addRandomSuffix: false,
      storeId,
    });
    return `/api/admin/documents?path=${encodeURIComponent(`${DOCS_PREFIX}${pathname}`)}`;
  }

  const filePath = path.join(LOCAL_UPLOAD_DIR, DOCS_PREFIX, pathname);
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, data);
  return `/uploads/${DOCS_PREFIX}${pathname}`;
}

/** Reads a private student document. Returns null when it does not exist or the path is not a document path. */
export async function readStudentDocument(pathname: string) {
  const storeId = process.env.DOCS_STORE_ID;
  if (!storeId || !pathname.startsWith(DOCS_PREFIX) || pathname.includes("..")) return null;
  const result = await get(pathname, { access: "private", storeId });
  if (!result || result.statusCode !== 200 || !result.stream) return null;
  return { stream: result.stream, contentType: result.blob.contentType };
}
