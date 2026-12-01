import Link from 'next/link';
import { PageBanner } from '@/components/PageBanner';
import { CalendlyScheduleButton } from '@/components/CalendlyScheduleButton';
import { TuleSpringsGlance } from '@/components/TuleSpringsGlance';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { routeMetadata } from '@/lib/page-seo';
import { BUSINESS } from '@/lib/site-contact';
import { REALSCOUT_LISTING_PROPS } from '@/lib/realscout';

export const metadata = routeMetadata('/north-las-vegas-tule-springs');

export default function NorthLasVegasTuleSpringsPage() {
  return (
    <>
      <BreadcrumbJsonLd path="/north-las-vegas-tule-springs" />
      <PageBanner
        title="North Las Vegas & Tule Springs"
        subtitle="North Las Vegas, Nevada Real Estate Guide"
        breadcrumb={[
          { label: 'Home', href: '/' },
          { label: 'Tule Springs', href: '/tule-springs' },
          { label: 'North Las Vegas' },
        ]}
      />
      <TuleSpringsGlance headingId="nlv-tule-glance-heading" />
      <section className="buyer-section realscout-below-hero">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Homes for Sale</span>
            <h2>North Las Vegas & Tule Springs Listings</h2>
            <p>
              Search current inventory along the 215 Beltway corridor in North Las Vegas, including the Tule Springs
              master-plan area commonly filed under ZIP codes 89084 and 89086.
            </p>
          </div>
          <div className="realscout-widget-container realscout-main">
            {/* @ts-expect-error RealScout custom element */}
            <realscout-office-listings {...REALSCOUT_LISTING_PROPS} />
          </div>
          <p className="mt-4">
            Continue with <Link href="/tule-springs-homes-for-sale">Tule Springs homes for sale</Link>,{' '}
            <Link href="/tule-springs-neighborhoods">Tule Springs neighborhoods</Link>, or{' '}
            <Link href="/listings">all active listings</Link>.
          </p>
        </div>
      </section>
      <section className="cta-section">
        <div className="container">
          <div className="cta-content text-center">
            <h2>Explore North Las Vegas Real Estate</h2>
            <p>Dr. Jan Duffy serves Tule Springs and greater North Las Vegas with neighborhood-level guidance.</p>
            <div className="cta-buttons">
              <a href={`tel:${BUSINESS.phoneE164}`} className="btn btn-primary btn-lg">
                <i className="fas fa-phone" aria-hidden="true"></i> Call {BUSINESS.phoneDisplay}
              </a>
              <CalendlyScheduleButton
                className="btn btn-outline-light btn-lg"
                event="buyer-consultation-30-min"
                placement="north-las-vegas-tule-springs-cta"
              >
                Book a consultation
              </CalendlyScheduleButton>
              <CalendlyScheduleButton
                className="btn btn-outline-light btn-lg"
                event="showing"
                placement="north-las-vegas-tule-springs-showing"
              >
                Schedule a showing
              </CalendlyScheduleButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
