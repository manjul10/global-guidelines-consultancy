import { cookies } from "next/headers";
import { createHmac, timingSafeEqual } from "crypto";
import { prisma } from "@/lib/db/prisma";

// Students use their own signed cookie, fully separate from the staff NextAuth session,
// so a student login can never satisfy the /dashboard guard or admin server actions.
const COOKIE_NAME = "gg_student";
const MAX_AGE_SECONDS = 60 * 60 * 24 * 14;

function signingKey() {
  const secret = process.env.NEXTAUTH_SECRET;
  if (!secret) {
    if (process.env.NODE_ENV === "production") throw new Error("NEXTAUTH_SECRET must be set in production");
    return "student-session:dev-only-secret";
  }
  return `student-session:${secret}`;
}

function sign(payload: string) {
  return createHmac("sha256", signingKey()).update(payload).digest("base64url");
}

export function setStudentSession(studentId: string) {
  const exp = Math.floor(Date.now() / 1000) + MAX_AGE_SECONDS;
  const payload = Buffer.from(JSON.stringify({ sid: studentId, exp })).toString("base64url");
  cookies().set(COOKIE_NAME, `${payload}.${sign(payload)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: MAX_AGE_SECONDS,
  });
}

export function clearStudentSession() {
  cookies().delete(COOKIE_NAME);
}

function readStudentId(): string | null {
  const raw = cookies().get(COOKIE_NAME)?.value;
  if (!raw) return null;
  const [payload, signature] = raw.split(".");
  if (!payload || !signature) return null;

  const expected = Buffer.from(sign(payload));
  const given = Buffer.from(signature);
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return null;

  try {
    const { sid, exp } = JSON.parse(Buffer.from(payload, "base64url").toString());
    if (typeof sid !== "string" || typeof exp !== "number" || exp < Date.now() / 1000) return null;
    return sid;
  } catch {
    return null;
  }
}

export async function getCurrentStudent() {
  const id = readStudentId();
  if (!id) return null;
  return prisma.student.findUnique({
    where: { id },
    select: { id: true, name: true, email: true, phone: true, createdAt: true },
  });
}
