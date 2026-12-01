import { PageBanner } from '@/components/PageBanner';
import { CalendlyScheduleButton } from '@/components/CalendlyScheduleButton';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { routeMetadata } from '@/lib/page-seo';
import { BUSINESS } from '@/lib/site-contact';
import { REALSCOUT_LISTING_PROPS } from '@/lib/realscout';

export const metadata = routeMetadata('/north-las-vegas-tule-springs');

export default function NorthLasVegasTuleSpringsPage() {
  return (
    <>
      <BreadcrumbJsonLd path="/north-las-vegas-tule-springs" />
      <PageBanner title="North Las Vegas & Tule Springs" subtitle="North Las Vegas, Nevada Real Estate Guide" breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Tule Springs', href: '/tule-springs' }, { label: 'North Las Vegas' }]} />
      <section className="buyer-section realscout-below-hero">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Homes for Sale</span>
            <h2>North Las Vegas & Tule Springs Listings</h2>
            <p>See the latest home listings in Tule Springs and greater North Las Vegas, Nevada.</p>
          </div>
          <div className="realscout-widget-container realscout-main">
            {/* @ts-expect-error RealScout custom element */}
            <realscout-office-listings {...REALSCOUT_LISTING_PROPS} />
          </div>
        </div>
      </section>
      <section className="cta-section">
        <div className="container">
          <div className="cta-content text-center">
            <h2>Explore North Las Vegas Real Estate</h2>
            <p>Dr. Jan Duffy serves Tule Springs and greater North Las Vegas with neighborhood-level guidance.</p>
            <div className="cta-buttons">
              <a href={`tel:${BUSINESS.phoneE164}`} className="btn btn-primary btn-lg"><i className="fas fa-phone"></i> Call {BUSINESS.phoneDisplay}</a>
              <CalendlyScheduleButton
                className="btn btn-outline-light btn-lg"
                event="buyer-consultation-30-min"
                placement="north-las-vegas-tule-springs-cta"
              >
                Book a consultation
              </CalendlyScheduleButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
