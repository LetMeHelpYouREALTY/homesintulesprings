import Link from 'next/link';
import { PageBanner } from '@/components/PageBanner';
import { CalendlyScheduleButton } from '@/components/CalendlyScheduleButton';
import { TuleSpringsGlance } from '@/components/TuleSpringsGlance';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { routeMetadata } from '@/lib/page-seo';
import { BUSINESS } from '@/lib/site-contact';
import { REALSCOUT_LISTING_PROPS } from '@/lib/realscout';

export const metadata = routeMetadata('/tule-springs');

export default function TuleSpringsPage() {
  return (
    <>
      <BreadcrumbJsonLd path="/tule-springs" />
      <PageBanner title="Tule Springs" subtitle="North Las Vegas, Nevada Real Estate & Community" />
      <TuleSpringsGlance headingId="tule-springs-glance-heading" />
      <section className="buyer-section realscout-below-hero">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Homes for Sale</span>
            <h2>Browse Tule Springs Listings</h2>
            <p>See the latest home listings in Tule Springs and North Las Vegas, Nevada.</p>
          </div>
          <div className="realscout-widget-container realscout-main">
            {/* @ts-expect-error RealScout custom element */}
            <realscout-office-listings {...REALSCOUT_LISTING_PROPS} />
          </div>
          <div className="benefits-row mt-4">
            <div className="benefit-item">
              <i className="fas fa-search" aria-hidden="true"></i>
              <h4>
                <Link href="/tule-springs-homes-for-sale">Homes for sale</Link>
              </h4>
              <p>Start with live inventory in Tule Springs and ZIP 89084 / 89086.</p>
            </div>
            <div className="benefit-item">
              <i className="fas fa-chart-line" aria-hidden="true"></i>
              <h4>
                <Link href="/sellers">Seller valuation</Link>
              </h4>
              <p>Request a market analysis before you price or list.</p>
            </div>
            <div className="benefit-item">
              <i className="fas fa-calendar-alt" aria-hidden="true"></i>
              <h4>
                <Link href="/contact">Book time with Dr. Duffy</Link>
              </h4>
              <p>A 30-minute consultation to clarify buy or sell next steps.</p>
            </div>
          </div>
          <p className="mt-4">
            Explore <Link href="/tule-springs-villages">Tule Springs villages</Link>,{' '}
            <Link href="/tule-springs-schools">schools near Tule Springs</Link>,{' '}
            <Link href="/tule-springs-amenities">parks and amenities in Tule Springs</Link>,{' '}
            <Link href="/why-tule-springs">why buyers choose Tule Springs</Link>, and{' '}
            <Link href="/tule-springs-new-homes">new homes in North Las Vegas</Link>.
          </p>
        </div>
      </section>
      <section className="cta-section">
        <div className="container">
          <div className="cta-content text-center">
            <h2>Find Your Tule Springs Home</h2>
            <p>Dr. Jan Duffy will help you find the right home in Tule Springs or North Las Vegas, Nevada.</p>
            <div className="cta-buttons">
              <a href={`tel:${BUSINESS.phoneE164}`} className="btn btn-primary btn-lg">
                <i className="fas fa-phone" aria-hidden="true"></i> Call {BUSINESS.phoneDisplay}
              </a>
              <CalendlyScheduleButton
                className="btn btn-outline-light btn-lg"
                event="buyer-consultation-30-min"
                placement="tule-springs-cta"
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
