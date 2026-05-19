"use server";

import { z } from "zod";

const schema = z.object({
  name: z.string().min(1).max(80),
  contact: z.string().min(3).max(120),
  message: z.string().min(1).max(500),
  topic: z.enum(["custom", "product", "partnership", "other"]).default("other"),
});

type Result = { ok: true } | { ok: false; error: string };

export async function sendContactMessageAction(formData: FormData): Promise<Result> {
  const parsed = schema.safeParse({
    name: formData.get("name"),
    contact: formData.get("contact"),
    message: formData.get("message"),
    topic: formData.get("topic") ?? "other",
  });
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid input" };
  }
  // In production, write to a `contact_messages` table or send email.
  // For demo we just log on the server.
  console.log("[skywood] contact message", parsed.data);
  return { ok: true };
}
