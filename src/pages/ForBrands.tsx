import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { SEO } from '@/components/SEO';

export function ForBrands() {
  return (
    <div className="bg-white">
      <SEO
        title="For Financial Institutions"
        description="Structured customer acquisition for regulated markets. Campaigns introduced through curated environments aligned with compliance frameworks and underwriting parameters."
        path="/for-brands"
      />
      {/* Header */}
      <section className="pt-16 pb-12 lg:pt-20 lg:pb-16">
        <div className="container-institutional">
          <div className="max-w-3xl mx-auto">
            <p className="text-sm text-gray-500 uppercase tracking-wider">For Brands</p>
            <h1 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-medium text-[#1a1a1a] leading-tight tracking-tight">
              For Financial Institutions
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
              Customer acquisition in regulated markets cannot be treated as a generic performance
              channel.
            </p>
            <p className="mt-4 text-gray-600 leading-relaxed">
              Institutions operate within:
            </p>
            <ul className="mt-4 space-y-3">
              {[
                'Compliance frameworks',
                'Underwriting parameters',
                'Risk-adjusted approval thresholds',
                'Long-term portfolio considerations',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0b1f3a] mt-2 flex-shrink-0" />
                  <span className="text-gray-600">{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[#1a1a1a] font-medium">
              Distribution must respect these realities.
            </p>
          </div>
        </div>
      </section>

      <Separator />

      {/* Structured Activation */}
      <section className="section-padding">
        <div className="container-institutional">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-medium text-[#1a1a1a] tracking-tight">
              Structured Activation
            </h2>
            <p className="mt-6 text-gray-600 leading-relaxed">
              Campaigns are introduced through curated environments aligned with product positioning
              and eligibility logic.
            </p>
            <div className="mt-6 space-y-4">
              <p className="text-gray-600 leading-relaxed">
                <span className="text-[#1a1a1a] font-medium">Activation is phased.</span>{' '}
                Exposure is monitored. Scaling occurs only when validation signals support it.
              </p>
              <p className="text-gray-600 leading-relaxed">
                This reduces volatility and protects portfolio health.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Separator />

      {/* Vertical Focus */}
      <section className="section-padding">
        <div className="container-institutional">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-medium text-[#1a1a1a] tracking-tight">
              Vertical Focus
            </h2>

            <div className="mt-8 space-y-8">
              {/* Insurance */}
              <div>
                <h3 className="text-xl font-medium text-[#1a1a1a]">Insurance</h3>
                <ul className="mt-4 space-y-3">
                  {[
                    'Policy issuance quality',
                    'Premium-to-profile fit',
                    'Documentation accuracy',
                    'Retention exposure',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0b1f3a] mt-2 flex-shrink-0" />
                      <span className="text-gray-600">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Banking */}
              <div>
                <h3 className="text-xl font-medium text-[#1a1a1a]">Banking & Cards</h3>
                <ul className="mt-4 space-y-3">
                  {[
                    'Eligibility alignment',
                    'Segment-specific placement',
                    'Responsible representation',
                    'Cohort monitoring',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0b1f3a] mt-2 flex-shrink-0" />
                      <span className="text-gray-600">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Separator />

      {/* CTA */}
      <section className="section-padding">
        <div className="container-institutional">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-medium text-[#1a1a1a] tracking-tight">
              Institutional Dialogue
            </h2>
            <p className="mt-6 text-gray-600 leading-relaxed">
              If you are evaluating structured customer acquisition models within regulated
              categories, we welcome a discussion.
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
