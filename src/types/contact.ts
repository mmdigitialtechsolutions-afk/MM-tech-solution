export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  budget: string;
  message: string;
}

export interface ContactSubmission extends ContactFormData {
  id?: string;
  created_at?: string;
  status?: "new" | "contacted" | "qualified" | "closed";
}
