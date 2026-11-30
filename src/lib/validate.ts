import { z } from "zod";

// Remove control characters (except newline/tab) and collapse absurd whitespace.
export function clean(input: string): string {
  return input
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/[ \t]{3,}/g, "  ")
    .replace(/\n{4,}/g, "\n\n\n")
    .trim();
}

const text = (min: number, max: number) =>
  z.string().transform(clean).pipe(z.string().min(min).max(max));

export const TOPICS = [
  "AI video ads / UGC",
  "AI film or animation",
  "Machine learning / MLOps",
  "Flutter / mobile app",
  "Web app / backend",
  "Social media automation",
  "Request access to private films",
  "Other"
] as const;

export const contactSchema = z.object({
  name: text(2, 80),
  email: z.string().trim().toLowerCase().email().max(160),
  topic: z.enum(TOPICS).default("Other"),
  message: text(10, 2000),
  website: z.string().max(200).optional() // honeypot: real people leave it empty; bots that fill it get a fake success in the route
}).strict();

export const guestbookSchema = z.object({
  display_name: text(2, 40),
  message: text(3, 280),
  website: z.string().max(200).optional()
}).strict();

export type ContactInput = z.infer<typeof contactSchema>;
export type GuestbookInput = z.infer<typeof guestbookSchema>;
