import type { VercelRequest, VercelResponse } from '@vercel/node';
import { publisherSchema } from '../src/lib/validation';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const result = publisherSchema.safeParse(req.body);
    
    if (!result.success) {
      return res.status(400).json({ 
        error: 'Validation failed', 
        details: result.error.errors 
      });
    }

    // In a production environment, you would:
    // 1. Store the submission in a database
    // 2. Send a notification email
    // 3. Trigger any necessary webhooks
    
    // For now, we just log and return success
    console.log('Publisher submission received:', result.data);

    return res.status(200).json({ 
      success: true, 
      message: 'Submission received' 
    });
  } catch (error) {
    console.error('Error processing publisher submission:', error);
    return res.status(500).json({ 
      error: 'Internal server error' 
    });
  }
}
