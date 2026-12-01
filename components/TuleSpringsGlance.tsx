type TuleSpringsGlanceProps = {
  /** Optional heading override for page context */
  headingId?: string;
};

/**
 * Neutral, verified area facts for Tule Springs (no builders / sub-community names).
 * Shared across home and area landing pages for consistent local SEO + engagement.
 */
export function TuleSpringsGlance({ headingId = 'tule-glance-heading' }: TuleSpringsGlanceProps) {
  return (
    <section className="market-snapshot" aria-labelledby={headingId}>
      <div className="container">
        <div className="section-header">
          <h2 id={headingId}>Tule Springs at a glance</h2>
          <p>Area landmarks and the master plan that frames home search in North Las Vegas.</p>
        </div>
        <ul className="text-start" style={{ maxWidth: '720px', margin: '0 auto' }}>
          <li>
            <strong>Tule Springs Fossil Beds National Monument:</strong> about 22,650 acres, established December 19,
            2014; no street address; South Unit access at Aliante Parkway and Moonlight Falls Avenue, North Las Vegas.
          </li>
          <li>
            <strong>Floyd Lamb Park at Tule Springs:</strong> 680 acres at 9200 Tule Springs Road, Las Vegas, NV 89131 — a
            City of Las Vegas park, not North Las Vegas, and not part of The Villages at Tule Springs.
          </li>
          <li>
            <strong>The Villages at Tule Springs:</strong> a master plan in the City of North Las Vegas along the 215
            Beltway; home listings for the area are often filed in ZIP codes 89084 and 89086.
          </li>
        </ul>
      </div>
    </section>
  );
}
