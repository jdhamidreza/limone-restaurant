import { Hero } from '../components/Hero'
import { Link } from 'react-router-dom'

type HomePageProps = {
  heroKeyFact: string
  error: string | null
}

export function HomePage({ heroKeyFact, error }: HomePageProps) {
  return (
    <>
      <Hero />

      <main className="home-content" aria-live="polite">
        <figure className="home-photo-banner">
          <img src="/images/home-exterior.jpg" alt="Little Lemon exterior overlooking the Chicago River at dusk" loading="lazy" />
          <figcaption>Waterfront dining with panoramic skyline views &mdash; best enjoyed at golden hour.</figcaption>
        </figure>

        <section className="availability-banner home-availability">
          <p>{heroKeyFact}</p>
          {error && <p className="field-error">{error}</p>}
          <p>
            Ready to dine with us?{' '}
            <Link to="/reserve" className="inline-link">
              Reserve a table
            </Link>{' '}
            to lock in your preferred time.
          </p>
        </section>
      </main>
    </>
  )
}
