const highlights = [
  {
    label: 'Family-owned since 1995',
    detail: 'Two generations of restaurateurs serving the Near North Side.'
  },
  {
    label: 'Mediterranean pantry',
    detail: 'Cold-pressed olive oil, preserved citrus, spices from partner farms.'
  },
  {
    label: 'Community table',
    detail: 'Weekly chef dinners, live vinyl nights, and rooftop herb classes.'
  }
]

export function AboutSection() {
  return (
    <section className="about-section" id="about-section" aria-labelledby="about-heading">
      <div className="about-copy">
        <p className="eyebrow">About us</p>
        <h2 id="about-heading">Little Lemon is Chicago&rsquo;s citrus-forward gathering place</h2>
        <p>
          Nestled between River North and Old Town, Little Lemon blends our Cypriot grandmother&rsquo;s recipes with the
          seasonality of the Midwest. Handmade pastas share the table with wood-fired seafood, bright salads, and citrus
          desserts that inspired our name. We source produce from urban farms across the city and pour a rotating list of
          zero-proof cocktails, boutique wines, and spritzes.
        </p>
        <p>
          From birthdays to late-night catch-ups, we design every service to feel like an extended family dinner—warm,
          unrushed, and full of stories. When you dine with us, you taste the way we grew up eating: lots of herbs, bold
          acidity, and a little olive oil on everything.
        </p>
      </div>

      <div className="about-highlights" role="list">
        {highlights.map((highlight) => (
          <article key={highlight.label} className="about-card" role="listitem">
            <h3>{highlight.label}</h3>
            <p>{highlight.detail}</p>
          </article>
        ))}
      </div>
    </section>
  )
}


