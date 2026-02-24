import { z } from 'zod';

export const publisherSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Valid email is required'),
  website: z.string().url('Valid URL is required'),
  channel: z.string().min(1, 'Primary channel is required'),
  geography: z.string().min(2, 'Primary geography is required'),
  trafficRange: z.string().min(1, 'Traffic range is required'),
  verticals: z.array(z.string()).min(1, 'At least one vertical is required'),
  notes: z.string().optional(),
});

export type PublisherFormData = z.infer<typeof publisherSchema>;

export const contactSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Valid email is required'),
  vertical: z.string().min(1, 'Vertical is required'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

export type ContactFormData = z.infer<typeof contactSchema>;
