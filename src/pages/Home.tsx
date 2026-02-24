import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { SEO } from '@/components/SEO';

export function Home() {
  return (
    <div className="bg-white">
      <SEO
        title="High-Intent Customer Acquisition for Regulated Financial Institutions"
        description="Structural discipline in BFSI customer acquisition. We collaborate with select distribution environments to support measured, policy-aligned growth across banking and insurance verticals."
        path="/"
      />
      {/* Hero Section */}
      <section className="section-padding">
        <div className="container-institutional">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-medium text-[#1a1a1a] leading-tight tracking-tight">
              High-Intent Customer Acquisition for Regulated Financial Institutions
            </h1>
            <p className="mt-6 text-lg text-gray-600 leading-relaxed">
              Financial services operate within underwriting constraints, compliance obligations, 
              and approval economics. Customer acquisition in this environment requires structural 
              discipline rather than superficial scale.
            </p>
            <p className="mt-4 text-gray-600 leading-relaxed">
              We collaborate with select distribution environments to support measured, 
              policy-aligned growth across banking and insurance verticals.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/for-brands" className="btn-primary">
                For Brands
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
              <Link to="/for-publishers" className="btn-secondary">
                For Publishers
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Separator />

      {/* Reality of BFSI Acquisition */}
      <section className="section-padding">
        <div className="container-institutional">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-medium text-[#1a1a1a] tracking-tight">
              The Reality of BFSI Acquisition
            </h2>
            <p className="mt-6 text-gray-600 leading-relaxed">
              Digital growth in financial services continues across global markets. Yet within 
              regulated categories, growth is not determined by media spend alone.
            </p>
            <p className="mt-4 text-gray-600 leading-relaxed">
              It is shaped by:
            </p>
            <ul className="mt-4 space-y-3">
              {[
                'Approval thresholds',
                'Documentation quality',
                'Risk segmentation',
                'Issuance sensitivity',
                'Regulatory oversight',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0b1f3a] mt-2 flex-shrink-0" />
                  <span className="text-gray-600">{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[#1a1a1a] font-medium">
              Clicks are easy. Qualified customers are not.
            </p>
          </div>
        </div>
      </section>

      <Separator />

      {/* Controlled Distribution Model */}
      <section className="section-padding">
        <div className="container-institutional">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-medium text-[#1a1a1a] tracking-tight">
              A Controlled Distribution Model
            </h2>
            <p className="mt-6 text-gray-600 leading-relaxed">
              We operate through a structured activation framework rather than open marketplace 
              distribution.
            </p>
            <div className="mt-6 space-y-4">
              <p className="text-gray-600 leading-relaxed">
                <span className="text-[#1a1a1a] font-medium">Publisher onboarding is selective.</span>{' '}
                Campaign exposure is tiered. Scaling is conditional on validation stability.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Performance is monitored through approval efficiency and underwriting alignment 
                rather than superficial traffic metrics.
              </p>
            </div>
            <p className="mt-6 text-[#0b1f3a] font-medium">
              In regulated industries, filtration determines durability.
            </p>
          </div>
        </div>
      </section>

      <Separator />

      {/* Insurance Section */}
      <section className="section-padding">
        <div className="container-institutional">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-medium text-[#1a1a1a] tracking-tight">
              Insurance Requires Structural Discipline
            </h2>
            <p className="mt-6 text-gray-600 leading-relaxed">
              Insurance acquisition carries long-tail consequences beyond initial submission.
            </p>
            <p className="mt-4 text-gray-600 leading-relaxed">
              Policy issuance quality, premium alignment, documentation integrity, and free-look 
              sensitivity influence long-term portfolio performance.
            </p>
            <p className="mt-4 text-gray-600 leading-relaxed">
              We align distribution environments with educational and comparison-driven contexts 
              rather than impulse-driven placements.
            </p>
            <p className="mt-6 text-[#0b1f3a] font-medium">
              Sustained issuance stability matters more than short-term spikes.
            </p>
          </div>
        </div>
      </section>

      <Separator />

      {/* Banking Section */}
      <section className="section-padding">
        <div className="container-institutional">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-medium text-[#1a1a1a] tracking-tight">
              Banking & Card Acquisition
            </h2>
            <p className="mt-6 text-gray-600 leading-relaxed">
              Eligibility misalignment rapidly erodes approval performance.
            </p>
            <p className="mt-4 text-gray-600 leading-relaxed">
              Measured acquisition requires:
            </p>
            <ul className="mt-4 space-y-3">
              {[
                'Segment-appropriate placement environments',
                'Clear qualification framing',
                'Responsible product representation',
                'Approval ratio monitoring by cohort',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0b1f3a] mt-2 flex-shrink-0" />
                  <span className="text-gray-600">{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[#1a1a1a] font-medium">
              Approval economics serve as the primary performance indicator — not click volume.
            </p>
          </div>
        </div>
      </section>

      <Separator />

      {/* Governance Section */}
      <section className="section-padding">
        <div className="container-institutional">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-medium text-[#1a1a1a] tracking-tight">
              Governance & Standards
            </h2>
            <p className="mt-6 text-gray-600 leading-relaxed">
              Regulated verticals demand structural safeguards.
            </p>
            <p className="mt-4 text-gray-600 leading-relaxed">
              We do not permit:
            </p>
            <ul className="mt-4 space-y-3">
              {[
                'Incentivized traffic',
                'Misleading claims',
                'Brand bidding conflicts',
                'Fabricated submissions',
                'Artificial amplification mechanisms',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0b1f3a] mt-2 flex-shrink-0" />
                  <span className="text-gray-600">{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-gray-600 leading-relaxed">
              Reputational risk compounds faster than growth in financial markets.
            </p>
            <p className="mt-4 text-[#0b1f3a] font-medium">
              Controls are not optional.
            </p>
          </div>
        </div>
      </section>

      <Separator />

      {/* Partnership CTA */}
      <section className="section-padding">
        <div className="container-institutional">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-medium text-[#1a1a1a] tracking-tight">
              Partnership
            </h2>
            <p className="mt-6 text-gray-600 leading-relaxed">
              Measured growth requires disciplined distribution.
            </p>
            <p className="mt-4 text-gray-600 leading-relaxed">
              If your mandate prioritizes underwriting stability and sustainable acquisition 
              economics, we welcome a conversation.
            </p>
            <div className="mt-8">
              <Link to="/contact" className="btn-primary">
                Contact
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
