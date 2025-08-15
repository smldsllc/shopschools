export interface LeadWebhookPayload {
  zip_code: string;
  grade: string;
  start_date_preference: string;
  school_type: string[];
  school_priorities: string[];
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  contact_consent: boolean;
}
