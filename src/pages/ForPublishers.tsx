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
import { publisherSchema, type PublisherFormData } from '@/lib/validation';
import { SEO } from '@/components/SEO';

export function ForPublishers() {
  const [formData, setFormData] = useState<PublisherFormData>({
    name: '',
    email: '',
    website: '',
    channel: '',
    geography: '',
    trafficRange: '',
    verticals: [],
    notes: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (field: keyof PublisherFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleVerticalChange = (vertical: string) => {
    setFormData((prev) => {
      const verticals = prev.verticals.includes(vertical)
        ? prev.verticals.filter((v) => v !== vertical)
        : [...prev.verticals, vertical];
      return { ...prev, verticals };
    });
    if (errors.verticals) {
      setErrors((prev) => ({ ...prev, verticals: '' }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrors({});

    const result = publisherSchema.safeParse(formData);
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
      const response = await fetch('/api/publisher', {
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
          title="For Distribution Partners"
          description="Publisher partnerships for financial services. We collaborate with publishers who prioritize informed audience engagement over opportunistic traffic strategies."
          path="/for-publishers"
        />
        <section className="section-padding">
          <div className="container-institutional">
            <div className="max-w-xl mx-auto text-center">
              <div className="w-12 h-12 rounded-full bg-[#0b1f3a] flex items-center justify-center mx-auto">
                <Check className="w-6 h-6 text-white" />
              </div>
              <h2 className="mt-6 text-2xl font-medium text-[#1a1a1a]">Submission Received</h2>
              <p className="mt-4 text-gray-600 leading-relaxed">
                Thank you for your interest. We review all publisher inquiries directly and will
                respond within 5-7 business days if there is alignment.
              </p>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="bg-white">
      <SEO
        title="For Distribution Partners"
        description="Publisher partnerships for financial services. We collaborate with publishers who prioritize informed audience engagement over opportunistic traffic strategies."
        path="/for-publishers"
      />
      {/* Header */}
      <section className="pt-16 pb-12 lg:pt-20 lg:pb-16">
        <div className="container-institutional">
          <div className="max-w-3xl mx-auto">
            <p className="text-sm text-gray-500 uppercase tracking-wider">For Publishers</p>
            <h1 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-medium text-[#1a1a1a] leading-tight tracking-tight">
              For Distribution Partners
            </h1>
          </div>
        </div>
      </section>

      <Separator />

      {/* Main Content */}
      <section className="section-padding">
        <div className="container-institutional">
          <div className="max-w-3xl mx-auto">
            <p className="text-gray-600 leading-relaxed">
              We collaborate with publishers operating within financial services, insurance, and
              banking categories who prioritize informed audience engagement over opportunistic
              traffic strategies.
            </p>
            <p className="mt-4 text-gray-600 leading-relaxed">
              Suitable partners operate within:
            </p>
            <ul className="mt-4 space-y-3">
              {[
                'Educational finance platforms',
                'Comparison-driven environments',
                'Professional newsletters',
                'Responsible content ecosystems',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0b1f3a] mt-2 flex-shrink-0" />
                  <span className="text-gray-600">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Separator />

      {/* Alignment Expectations */}
      <section className="section-padding">
        <div className="container-institutional">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-medium text-[#1a1a1a] tracking-tight">
              Alignment Expectations
            </h2>
            <p className="mt-6 text-gray-600 leading-relaxed">
              We do not engage with:
            </p>
            <ul className="mt-4 space-y-3">
              {[
                'Incent traffic models',
                'Arbitrage-driven amplification',
                'Misleading positioning',
                'Brand bidding violations',
                'Fabricated submissions',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0b1f3a] mt-2 flex-shrink-0" />
                  <span className="text-gray-600">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Separator />

      {/* Long-Term Orientation */}
      <section className="section-padding">
        <div className="container-institutional">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-medium text-[#1a1a1a] tracking-tight">
              Long-Term Orientation
            </h2>
            <p className="mt-6 text-gray-600 leading-relaxed">
              Durable partnerships are built on:
            </p>
            <ul className="mt-4 space-y-3">
              {[
                'Audience alignment',
                'Transparent performance signals',
                'Responsible representation',
                'Regulatory awareness',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0b1f3a] mt-2 flex-shrink-0" />
                  <span className="text-gray-600">{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-gray-600 leading-relaxed">
              If your model prioritizes longevity over volatility, we welcome a submission.
            </p>
          </div>
        </div>
      </section>

      <Separator />

      {/* Publisher Form */}
      <section className="section-padding">
        <div className="container-institutional">
          <div className="max-w-2xl">
            <h2 className="text-2xl md:text-3xl font-medium text-[#1a1a1a] tracking-tight">
              Publisher Application
            </h2>
            <p className="mt-4 text-gray-600 leading-relaxed">
              Please complete the form below. All fields are required unless marked optional.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
              {/* Name */}
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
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

              {/* Website */}
              <div className="space-y-2">
                <Label htmlFor="website">Website/Channel URL</Label>
                <Input
                  id="website"
                  type="url"
                  value={formData.website}
                  onChange={(e) => handleInputChange('website', e.target.value)}
                  className={errors.website ? 'border-red-500' : ''}
                />
                {errors.website && <p className="text-sm text-red-500">{errors.website}</p>}
              </div>

              {/* Primary Channel */}
              <div className="space-y-2">
                <Label htmlFor="channel">Primary Channel</Label>
                <Select
                  value={formData.channel}
                  onValueChange={(value) => handleInputChange('channel', value)}
                >
                  <SelectTrigger className={errors.channel ? 'border-red-500' : ''}>
                    <SelectValue placeholder="Select channel" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="seo">SEO</SelectItem>
                    <SelectItem value="youtube">YouTube</SelectItem>
                    <SelectItem value="newsletter">Newsletter</SelectItem>
                    <SelectItem value="social">Social</SelectItem>
                  </SelectContent>
                </Select>
                {errors.channel && <p className="text-sm text-red-500">{errors.channel}</p>}
              </div>

              {/* Geography */}
              <div className="space-y-2">
                <Label htmlFor="geography">Primary Geography</Label>
                <Input
                  id="geography"
                  value={formData.geography}
                  onChange={(e) => handleInputChange('geography', e.target.value)}
                  className={errors.geography ? 'border-red-500' : ''}
                />
                {errors.geography && <p className="text-sm text-red-500">{errors.geography}</p>}
              </div>

              {/* Traffic Range */}
              <div className="space-y-2">
                <Label htmlFor="trafficRange">Monthly Traffic Range</Label>
                <Select
                  value={formData.trafficRange}
                  onValueChange={(value) => handleInputChange('trafficRange', value)}
                >
                  <SelectTrigger className={errors.trafficRange ? 'border-red-500' : ''}>
                    <SelectValue placeholder="Select range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="10k-50k">10,000 - 50,000</SelectItem>
                    <SelectItem value="50k-100k">50,000 - 100,000</SelectItem>
                    <SelectItem value="100k-500k">100,000 - 500,000</SelectItem>
                    <SelectItem value="500k+">500,000+</SelectItem>
                  </SelectContent>
                </Select>
                {errors.trafficRange && <p className="text-sm text-red-500">{errors.trafficRange}</p>}
              </div>

              {/* Verticals */}
              <div className="space-y-3">
                <Label>Verticals (Select all that apply)</Label>
                <div className="flex flex-wrap gap-4">
                  {['Insurance', 'Cards'].map((vertical) => (
                    <label key={vertical} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.verticals.includes(vertical)}
                        onChange={() => handleVerticalChange(vertical)}
                        className="w-4 h-4 border-gray-300 rounded text-[#0b1f3a] focus:ring-[#0b1f3a]"
                      />
                      <span className="text-sm text-gray-600">{vertical}</span>
                    </label>
                  ))}
                </div>
                {errors.verticals && <p className="text-sm text-red-500">{errors.verticals}</p>}
              </div>

              {/* Notes */}
              <div className="space-y-2">
                <Label htmlFor="notes">Notes (Optional)</Label>
                <Textarea
                  id="notes"
                  value={formData.notes}
                  onChange={(e) => handleInputChange('notes', e.target.value)}
                  rows={4}
                />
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
                {isSubmitting ? 'Submitting...' : 'Submit Application'}
              </Button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
