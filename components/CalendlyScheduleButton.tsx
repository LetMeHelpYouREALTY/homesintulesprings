import type { ReactNode } from 'react';
import { calendlyEventUrl, type CalendlyEvent, DEFAULT_CALENDLY_EVENT } from '@/lib/calendly';

type CalendlyScheduleButtonProps = {
  className?: string;
  children?: ReactNode;
  /** Which allowed Calendly event to open */
  event?: CalendlyEvent;
  /** utm_content value for placement tracking */
  placement?: string;
};

/**
 * Plain Calendly link (opens in a new tab). Preferred over popup widgets for
 * reliability, CSP compatibility, and conversion tracking.
 */
export function CalendlyScheduleButton({
  className,
  children = 'Book a consultation',
  event = DEFAULT_CALENDLY_EVENT,
  placement = 'cta-button',
}: CalendlyScheduleButtonProps) {
  const href = calendlyEventUrl(event, placement, { hideGdprBanner: true });

  return (
    <a
      href={href}
      className={className}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
      <span className="visually-hidden"> (opens Calendly in a new tab)</span>
    </a>
  );
}
