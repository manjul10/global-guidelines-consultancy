"use server";

import bcrypt from "bcryptjs";
import { z } from "zod";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db/prisma";
import { clearStudentSession, setStudentSession } from "@/lib/student/session";

const emailField = z.string().trim().toLowerCase().email("Please enter a valid email address");

const signupSchema = z.object({
  name: z.string().trim().min(2, "Full name must be at least 2 characters"),
  email: emailField,
  phone: z.string().trim().optional(),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

const loginSchema = z.object({
  email: emailField,
  password: z.string().min(1, "Please enter your password"),
});

type ActionResult = { success: true } | { success: false; error: string };

export async function signupStudentAction(formData: FormData): Promise<ActionResult> {
  const parsed = signupSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    phone: (formData.get("phone") as string) || undefined,
    password: formData.get("password"),
  });
  if (!parsed.success) return { success: false, error: parsed.error.errors[0]?.message || "Invalid input" };

  const { name, email, phone, password } = parsed.data;
  const existing = await prisma.student.findUnique({ where: { email }, select: { id: true } });
  if (existing) return { success: false, error: "An account with this email already exists. Please log in." };

  const student = await prisma.student.create({
    data: { name, email, phone: phone || null, passwordHash: await bcrypt.hash(password, 10) },
    select: { id: true },
  });
  setStudentSession(student.id);
  return { success: true };
}

export async function loginStudentAction(formData: FormData): Promise<ActionResult> {
  const parsed = loginSchema.safeParse({ email: formData.get("email"), password: formData.get("password") });
  if (!parsed.success) return { success: false, error: parsed.error.errors[0]?.message || "Invalid input" };

  const student = await prisma.student.findUnique({
    where: { email: parsed.data.email },
    select: { id: true, passwordHash: true },
  });
  const valid = student ? await bcrypt.compare(parsed.data.password, student.passwordHash) : false;
  if (!student || !valid) return { success: false, error: "Incorrect email or password." };

  setStudentSession(student.id);
  return { success: true };
}

export async function logoutStudentAction() {
  clearStudentSession();
  redirect("/student/login");
}
