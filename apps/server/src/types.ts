import { z } from 'zod';

export const LeadSchema = z.object({
  zip_code: z.string().min(3),
  grade: z.string().min(1),
  start_date_preference: z.string().min(1),
  school_type: z.array(z.string()).default([]),
  school_priorities: z.array(z.string()).default([]),
  first_name: z.string().min(1),
  last_name: z.string().min(1),
  email: z.string().email(),
  phone: z.string().regex(/^\+[1-9]\d{1,14}$/),
  contact_consent: z.literal(true)
});

export type LeadPayload = z.infer<typeof LeadSchema>;