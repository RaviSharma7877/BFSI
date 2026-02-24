import type { VercelRequest, VercelResponse } from '@vercel/node';
import { contactSchema } from '../src/lib/validation';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const result = contactSchema.safeParse(req.body);
    
    if (!result.success) {
      return res.status(400).json({ 
        error: 'Validation failed', 
        details: result.error.errors 
      });
    }

    // In a production environment, you would:
    // 1. Store the message in a database
    // 2. Send a notification email to the team
    // 3. Send an auto-reply to the sender
    
    // For now, we just log and return success
    console.log('Contact form submission received:', result.data);

    return res.status(200).json({ 
      success: true, 
      message: 'Message sent' 
    });
  } catch (error) {
    console.error('Error processing contact submission:', error);
    return res.status(500).json({ 
      error: 'Internal server error' 
    });
  }
}
