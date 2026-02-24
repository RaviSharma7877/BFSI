import { Separator } from '@/components/ui/separator';
import { SEO } from '@/components/SEO';

export function Standards() {
  return (
    <div className="bg-white">
      <SEO
        title="Governance Framework"
        description="Our governance framework reflects regulated environments and underwriting sensitivity. Traffic integrity and prohibited practices for BFSI customer acquisition."
        path="/standards"
      />
      {/* Header */}
      <section className="pt-16 pb-12 lg:pt-20 lg:pb-16">
        <div className="container-institutional">
          <div className="max-w-3xl mx-auto">
            <p className="text-sm text-gray-500 uppercase tracking-wider">Standards</p>
            <h1 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-medium text-[#1a1a1a] leading-tight tracking-tight">
              Governance Framework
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
              Customer acquisition within financial services must operate within defined guardrails.
            </p>
            <p className="mt-4 text-gray-600 leading-relaxed">
              Our governance framework reflects regulated environments and underwriting sensitivity.
            </p>
          </div>
        </div>
      </section>

      <Separator />

      {/* Traffic Integrity */}
      <section className="section-padding">
        <div className="container-institutional">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-medium text-[#1a1a1a] tracking-tight">
              Traffic Integrity
            </h2>
            <p className="mt-6 text-gray-600 leading-relaxed">
              Partners must maintain:
            </p>
            <ul className="mt-4 space-y-3">
              {[
                'Transparent traffic sources',
                'Accurate product representation',
                'Responsible positioning',
                'Clear qualification context',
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

      {/* Prohibited Practices */}
      <section className="section-padding">
        <div className="container-institutional">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-medium text-[#1a1a1a] tracking-tight">
              Prohibited Practices
            </h2>
            <ul className="mt-6 space-y-3">
              {[
                'Incentivized submissions',
                'Fabricated data',
                'Brand bidding conflicts',
                'Misleading disclosures',
                'Artificial conversion generation',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0b1f3a] mt-2 flex-shrink-0" />
                  <span className="text-gray-600">{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[#0b1f3a] font-medium">
              Measured growth preserves institutional trust.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
