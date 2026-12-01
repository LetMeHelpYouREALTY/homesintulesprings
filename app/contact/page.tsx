import { PageBanner } from '@/components/PageBanner';
import { CalendlyScheduleButton } from '@/components/CalendlyScheduleButton';
import { FaqAccordion } from '@/components/FaqAccordion';
import { BreadcrumbJsonLd } from '@/components/seo/BreadcrumbJsonLd';
import { routeMetadata } from '@/lib/page-seo';
import {
  BUSINESS,
  OPENING_HOURS_DISPLAY,
  SOCIAL_URLS,
  getOfficeMapsDirectionsUrl,
  getOfficeMapsEmbedUrl,
} from '@/lib/site-contact';
import { REALSCOUT_LISTING_PROPS } from '@/lib/realscout';

export const metadata = routeMetadata('/contact');

export default function ContactPage() {
  return (
    <>
      <BreadcrumbJsonLd path="/contact" />
      <PageBanner title="Contact Dr. Jan Duffy" subtitle="Let's Talk About Your Tule Springs and North Las Vegas Goals" />
      <section className="buyer-section realscout-below-hero">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Homes for Sale</span>
            <h2>Browse Tule Springs Listings</h2>
            <p>Home listings in Tule Springs and North Las Vegas update frequently; confirm status and price with Dr. Duffy before visiting a property.</p>
          </div>
          <div className="realscout-widget-container realscout-main">
            {/* @ts-expect-error RealScout custom element */}
            <realscout-office-listings {...REALSCOUT_LISTING_PROPS} />
          </div>
        </div>
      </section>
      <section className="contact-section">
        <div className="container">
          <div className="contact-container">
            <div className="row">
              <div className="col-lg-5">
                <div className="contact-info">
                  <h2>Get In Touch</h2>
                  <p>Ready to buy or sell in Tule Springs or North Las Vegas, Nevada? Have questions about the local market? I&apos;m here to help.</p>
                  <ul className="contact-details">
                    <li>
                      <i className="fas fa-phone" aria-hidden="true"></i>
                      <div>
                        <strong>Phone</strong>
                        <br />
                        <a href={`tel:${BUSINESS.phoneE164}`}>{BUSINESS.phoneDisplay}</a>
                      </div>
                    </li>
                    <li>
                      <i className="fas fa-envelope" aria-hidden="true"></i>
                      <div>
                        <strong>Email</strong>
                        <br />
                        <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>
                      </div>
                    </li>
                    <li>
                      <i className="fas fa-map-marker-alt" aria-hidden="true"></i>
                      <div>
                        <strong>Office</strong>
                        <br />
                        {BUSINESS.officeAddress.streetAddress}
                        <br />
                        {BUSINESS.officeAddress.city}, {BUSINESS.officeAddress.region} {BUSINESS.officeAddress.postalCode}
                      </div>
                    </li>
                  </ul>
                  <div className="contact-action-buttons">
                    <a href={`tel:${BUSINESS.phoneE164}`} className="btn btn-primary">
                      <i className="fas fa-phone" aria-hidden="true"></i> Call
                    </a>
                    <CalendlyScheduleButton
                      className="btn btn-primary"
                      event="buyer-consultation-30-min"
                      placement="contact-actions"
                    >
                      <i className="fas fa-calendar-alt" aria-hidden="true"></i> Book consultation
                    </CalendlyScheduleButton>
                    <a
                      href={getOfficeMapsDirectionsUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline-primary"
                    >
                      <i className="fas fa-directions" aria-hidden="true"></i> Directions
                    </a>
                    <a
                      href="https://www.google.com/search?q=Dr+Jan+Duffy+Berkshire+Hathaway+HomeServices+Nevada+Properties+reviews"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline-primary"
                    >
                      <i className="fas fa-star" aria-hidden="true"></i> View Google Reviews
                    </a>
                  </div>
                  <div className="office-hours">
                    <h4>Office Hours</h4>
                    <p>
                      <strong>{OPENING_HOURS_DISPLAY.weekdaysLabel}:</strong> {OPENING_HOURS_DISPLAY.weekdaysHours}
                      <br />
                      <strong>{OPENING_HOURS_DISPLAY.saturdayLabel}:</strong> {OPENING_HOURS_DISPLAY.saturdayHours}
                      <br />
                      <strong>{OPENING_HOURS_DISPLAY.sundayLabel}:</strong> {OPENING_HOURS_DISPLAY.sundayHours}
                    </p>
                  </div>
                  <div className="map-embed mt-4" aria-label="Office location map">
                    <iframe
                      src={getOfficeMapsEmbedUrl()}
                      title={`Map to ${BUSINESS.name} office at ${BUSINESS.officeAddress.streetAddress}`}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      width="100%"
                      height="240"
                      style={{ border: 0 }}
                      allowFullScreen
                    />
                  </div>
                  <div className="social-links" style={{ marginTop: '30px' }}>
                    <a href={SOCIAL_URLS.facebook} aria-label="Facebook">
                      <i className="fab fa-facebook-f" aria-hidden="true"></i>
                    </a>
                    <a href={SOCIAL_URLS.instagram} aria-label="Instagram">
                      <i className="fab fa-instagram" aria-hidden="true"></i>
                    </a>
                    <a href={SOCIAL_URLS.linkedin} aria-label="LinkedIn">
                      <i className="fab fa-linkedin-in" aria-hidden="true"></i>
                    </a>
                    <a href={SOCIAL_URLS.youtube} aria-label="YouTube">
                      <i className="fab fa-youtube" aria-hidden="true"></i>
                    </a>
                  </div>
                </div>
              </div>
              <div className="col-lg-7">
                <div className="contact-form border rounded p-4 bg-light">
                  <h3 className="h4">Schedule a conversation</h3>
                  <p className="text-muted">
                    Book a 30-minute buyer consultation on Calendly — sellers can request a listing consultation, and the calendar also appears at the bottom of every page.
                  </p>
                  <div className="d-flex flex-wrap gap-2">
                    <CalendlyScheduleButton
                      className="btn btn-primary btn-lg"
                      event="buyer-consultation-30-min"
                      placement="contact-primary"
                    >
                      Book a buyer consultation
                    </CalendlyScheduleButton>
                    <CalendlyScheduleButton
                      className="btn btn-outline-primary btn-lg"
                      event="listing-consultation"
                      placement="contact-seller"
                    >
                      Book a listing consultation
                    </CalendlyScheduleButton>
                    <a href="#schedule" className="btn btn-outline-primary btn-lg">
                      Jump to calendar
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="faq-section" aria-labelledby="contact-faq-heading">
        <div className="container">
          <div className="section-title">
            <h2 id="contact-faq-heading">Frequently Asked Questions</h2>
            <p>Quick answers about working with Dr. Jan Duffy</p>
          </div>
          <FaqAccordion
            aria-labelledby="contact-faq-heading"
            items={[
              {
                question: 'What are your office hours?',
                answer: (
                  <p>
                    Monday–Friday 9:00 AM–5:00 PM and Saturday 10:00 AM–3:00 PM. Sunday by appointment. Call{' '}
                    <a href={`tel:${BUSINESS.phoneE164}`}>{BUSINESS.phoneDisplay}</a> or use Calendly to schedule.
                  </p>
                ),
              },
              {
                question: 'How do I contact Dr. Jan Duffy for Tule Springs real estate?',
                answer: (
                  <p>
                    Call {BUSINESS.phoneDisplay}, email {BUSINESS.email}, visit the office at {BUSINESS.officeAddress.streetAddress},{' '}
                    {BUSINESS.officeAddress.city}, {BUSINESS.officeAddress.region} {BUSINESS.officeAddress.postalCode}, or{' '}
                    <CalendlyScheduleButton
                      className="text-decoration-underline"
                      event="buyer-consultation-30-min"
                      placement="contact-faq"
                    >
                      schedule a Calendly consultation
                    </CalendlyScheduleButton>
                    .
                  </p>
                ),
              },
              {
                question: 'Does Dr. Jan Duffy help buyers and sellers in Tule Springs and North Las Vegas?',
                answer: (
                  <p>
                    Yes. Dr. Jan Duffy assists both home buyers and sellers in Tule Springs and North Las Vegas. She offers
                    home valuations for sellers and full buyer representation including home search and showings.
                  </p>
                ),
              },
            ]}
          />
        </div>
      </section>
      <section className="cta-section">
        <div className="container">
          <div className="cta-content text-center">
            <h2>Ready to Get Started?</h2>
            <p>Reach out today for a no-obligation conversation.</p>
            <div className="cta-buttons">
              <a href={`tel:${BUSINESS.phoneE164}`} className="btn btn-primary btn-lg">
                <i className="fas fa-phone" aria-hidden="true"></i> Call {BUSINESS.phoneDisplay}
              </a>
              <CalendlyScheduleButton
                className="btn btn-outline-light btn-lg"
                event="buyer-consultation-30-min"
                placement="contact-cta"
              >
                Book with Calendly
              </CalendlyScheduleButton>
              <a href={`mailto:${BUSINESS.email}`} className="btn btn-outline-light btn-lg">
                Email Dr. Duffy
              </a>
            </div>
          </div>
        </div>
      </section>
      <div className="floating-actions">
        <a
          href={`tel:${BUSINESS.phoneE164}`}
          className="fab-btn fab-phone pulse-animation"
          aria-label={`Call Dr. Duffy at ${BUSINESS.phoneDisplay}`}
        >
          <i className="fas fa-phone" aria-hidden="true"></i>
        </a>
      </div>
    </>
  );
}
