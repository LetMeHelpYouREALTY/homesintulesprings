import { PageBanner } from '@/components/PageBanner';
import { CalendlyScheduleButton } from '@/components/CalendlyScheduleButton';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { routeMetadata } from '@/lib/page-seo';
import { BUSINESS } from '@/lib/site-contact';
import { REALSCOUT_LISTING_PROPS } from '@/lib/realscout';

export const metadata = routeMetadata('/tule-springs-homes-for-sale');

export default function TuleSpringsHomesForSalePage() {
  return (
    <>
      <BreadcrumbJsonLd path="/tule-springs-homes-for-sale" />
      <PageBanner title="Tule Springs Homes for Sale" subtitle="Latest Home Listings in North Las Vegas, Nevada" />
      <section className="buyer-section realscout-below-hero">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">For Sale</span>
            <h2>Search Tule Springs Listings</h2>
            <p>Home listings update frequently in Tule Springs and nearby 89084 neighborhoods, so confirm status, price, and terms before you tour.</p>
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
            <h2>Ready to Buy?</h2>
            <p>Contact Dr. Jan Duffy for showings and local guidance across Tule Springs and North Las Vegas, Nevada.</p>
            <div className="cta-buttons">
              <a href={`tel:${BUSINESS.phoneE164}`} className="btn btn-primary btn-lg"><i className="fas fa-phone"></i> Call {BUSINESS.phoneDisplay}</a>
              <CalendlyScheduleButton
                className="btn btn-outline-light btn-lg"
                event="buyer-consultation-30-min"
                placement="tule-springs-homes-for-sale-cta"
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
