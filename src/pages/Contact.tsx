import { useState } from 'react';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Check } from 'lucide-react';
import { contactSchema, type ContactFormData } from '@/lib/validation';
import { SEO } from '@/components/SEO';

export function Contact() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    vertical: '',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (field: keyof ContactFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrors({});

    const result = contactSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.issues.forEach((err) => {
        const path = err.path[0];
        if (path) {
          fieldErrors[String(path)] = err.message;
        }
      });
      setErrors(fieldErrors);
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setIsSubmitted(true);
      } else {
        setErrors({ submit: 'Submission failed. Please try again.' });
      }
    } catch {
      setErrors({ submit: 'Submission failed. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="bg-white">
        <SEO
          title="Contact"
          description="For institutional discussions or partnership inquiries, please submit the form below. All inquiries are reviewed directly."
          path="/contact"
        />
        <section className="section-padding">
          <div className="container-institutional">
            <div className="max-w-xl mx-auto text-center">
              <div className="w-12 h-12 rounded-full bg-[#0b1f3a] flex items-center justify-center mx-auto">
                <Check className="w-6 h-6 text-white" />
              </div>
              <h2 className="mt-6 text-2xl font-medium text-[#1a1a1a]">Message Sent</h2>
              <p className="mt-4 text-gray-600 leading-relaxed">
                Thank you for your inquiry. All messages are reviewed directly and we will respond
                within 3-5 business days.
              </p>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="pt-16 pb-12 lg:pt-20 lg:pb-16">
        <div className="container-institutional">
          <div className="max-w-3xl mx-auto">
            <p className="text-sm text-gray-500 uppercase tracking-wider">Contact</p>
            <h1 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-medium text-[#1a1a1a] leading-tight tracking-tight">
              Contact
            </h1>
          </div>
        </div>
      </section>

      <Separator />

      {/* Contact Form */}
      <section className="section-padding">
        <div className="container-institutional">
          <div className="max-w-2xl">
            <p className="text-gray-600 leading-relaxed">
              For institutional discussions or partnership inquiries, please submit the form below.
            </p>
            <p className="mt-2 text-gray-600 leading-relaxed">
              All inquiries are reviewed directly.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
              {/* Name */}
              <div className="space-y-2">
                <Label htmlFor="name">Name / Company</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className={errors.name ? 'border-red-500' : ''}
                />
                {errors.name && <p className="text-sm text-red-500">{errors.name}</p>}
              </div>

              {/* Email */}
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className={errors.email ? 'border-red-500' : ''}
                />
                {errors.email && <p className="text-sm text-red-500">{errors.email}</p>}
              </div>

              {/* Vertical */}
              <div className="space-y-2">
                <Label htmlFor="vertical">Vertical</Label>
                <Select
                  value={formData.vertical}
                  onValueChange={(value) => handleInputChange('vertical', value)}
                >
                  <SelectTrigger className={errors.vertical ? 'border-red-500' : ''}>
                    <SelectValue placeholder="Select vertical" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="insurance">Insurance</SelectItem>
                    <SelectItem value="banking">Banking & Cards</SelectItem>
                    <SelectItem value="both">Both</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
                {errors.vertical && <p className="text-sm text-red-500">{errors.vertical}</p>}
              </div>

              {/* Message */}
              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => handleInputChange('message', e.target.value)}
                  rows={6}
                  className={errors.message ? 'border-red-500' : ''}
                />
                {errors.message && <p className="text-sm text-red-500">{errors.message}</p>}
              </div>

              {/* Submit Error */}
              {errors.submit && (
                <p className="text-sm text-red-500">{errors.submit}</p>
              )}

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary w-full sm:w-auto"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </Button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
