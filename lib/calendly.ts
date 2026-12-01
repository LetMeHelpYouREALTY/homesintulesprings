/** Allowed Calendly events for Dr. Jan Duffy (plain-link + optional embed). */
export type CalendlyEvent = 'buyer-consultation-30-min' | 'listing-consultation' | 'showing';

export const CALENDLY_UTM_SOURCE = 'homesintulesprings.com';

/** Default for this buyer-angle site (C09): buyer consultation. */
export const DEFAULT_CALENDLY_EVENT: CalendlyEvent = 'buyer-consultation-30-min';

export function calendlyEventUrl(
  event: CalendlyEvent = DEFAULT_CALENDLY_EVENT,
  placement: string,
  options?: { hideGdprBanner?: boolean; primaryColor?: string },
): string {
  const params = new URLSearchParams({
    utm_source: CALENDLY_UTM_SOURCE,
    utm_medium: 'website',
    utm_content: placement,
  });
  if (options?.hideGdprBanner) {
    params.set('hide_gdpr_banner', '1');
  }
  if (options?.primaryColor) {
    params.set('primary_color', options.primaryColor);
  }
  return `https://calendly.com/drjanduffy/${event}?${params.toString()}`;
}

/** Sitewide badge / default CTA URL */
export const CALENDLY_EVENT_URL = calendlyEventUrl(DEFAULT_CALENDLY_EVENT, 'sitewide-default');

/** Inline embed (brand primary color) */
export const CALENDLY_INLINE_URL = calendlyEventUrl(DEFAULT_CALENDLY_EVENT, 'sitewide-inline', {
  primaryColor: 'ff1400',
  hideGdprBanner: true,
});
