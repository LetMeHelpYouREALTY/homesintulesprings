import { CalendlyInline } from '@/components/CalendlyInline';
import { CalendlyScheduleButton } from '@/components/CalendlyScheduleButton';

/**
 * Full-width scheduler — included on every page (before footer).
 * Embed plus plain-link fallback for engagement if the widget is blocked.
 */
export function CalendlyScheduleSection() {
  return (
    <section id="schedule" className="calendly-site-section py-5" aria-labelledby="calendly-site-heading">
      <div className="container">
        <div className="section-header text-center mb-4">
          <h2 id="calendly-site-heading" className="h3">
            Book a buyer consultation with Dr. Jan Duffy
          </h2>
          <p className="text-muted mb-3">
            Choose a time that works for you — 30 minutes to map your Tule Springs home search.
          </p>
          <CalendlyScheduleButton
            className="btn btn-primary mb-4"
            event="buyer-consultation-30-min"
            placement="sitewide-schedule-section"
          >
            Open buyer consultation calendar
          </CalendlyScheduleButton>
        </div>
        <CalendlyInline />
      </div>
    </section>
  );
}
