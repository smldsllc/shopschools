import { Router, Request, Response } from 'express';
import { LeadSchema } from '../types.js';
import type { SupabaseClient } from '@supabase/supabase-js';

export function createLeadsRouter(supabase: SupabaseClient) {
  const router = Router();

  router.post('/', async (req: Request, res: Response) => {
    const parsed = LeadSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: 'Invalid payload', details: parsed.error.flatten() });
    }

    const lead = parsed.data;

    const { data, error } = await supabase
      .from('leads')
      .insert({
        zip_code: lead.zip_code,
        grade: lead.grade,
        start_date_preference: lead.start_date_preference,
        school_type: lead.school_type,
        school_priorities: lead.school_priorities,
        first_name: lead.first_name,
        last_name: lead.last_name,
        email: lead.email,
        phone: lead.phone,
        contact_consent: lead.contact_consent,
        accepted_schools_count: 0
      })
      .select()
      .single();

    if (error) {
      return res.status(500).json({ error: 'Failed to store lead' });
    }

    return res.status(201).json({ id: data.id });
  });

  return router;
}