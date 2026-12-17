"use server";

import { z } from "zod";
import { createInquiry } from "@/lib/modules/inquiries/service";
import { getCurrentStudent } from "@/lib/student/session";
import { BOOKABLE_TESTS } from "@/lib/student/tests";

const bookingSchema = z.object({
  kind: z.enum(["registration", "mock"]),
  test: z.enum(BOOKABLE_TESTS),
  preferredDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a preferred date")
    .refine((d) => d >= new Date().toISOString().slice(0, 10), "Preferred date cannot be in the past"),
  name: z.string().trim().min(2, "Full name must be at least 2 characters"),
  email: z.string().trim().email("Please enter a valid email address"),
  phone: z.string().trim().min(7, "Please enter a phone number we can call to confirm"),
  notes: z.string().trim().max(1000).optional(),
});

// Bookings are stored as inquiries so they land in the existing staff Inquiries inbox.
export async function submitTestBookingAction(formData: FormData) {
  const parsed = bookingSchema.safeParse({
    kind: formData.get("kind"),
    test: formData.get("test"),
    preferredDate: formData.get("preferredDate"),
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    notes: (formData.get("notes") as string) || undefined,
  });
  if (!parsed.success) return { success: false as const, error: parsed.error.errors[0]?.message || "Invalid input" };

  const b = parsed.data;
  const label = b.kind === "registration" ? "Test Registration" : "Mock Test Booking";
  const student = await getCurrentStudent();

  await createInquiry({
    name: b.name,
    email: b.email,
    phone: b.phone,
    serviceOfInterest: `${label} · ${b.test}`,
    message: [`${label} request for ${b.test}.`, `Preferred date: ${b.preferredDate}.`, b.notes ? `Notes: ${b.notes}` : null]
      .filter(Boolean)
      .join("\n"),
    studentId: student?.id,
  });

  return { success: true as const };
}
