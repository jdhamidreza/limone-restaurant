import { AboutSection } from '../components/AboutSection'

export function AboutPage() {
  return (
    <main className="page-content" aria-labelledby="about-page-heading">
      <header className="page-header">
        <p className="eyebrow">Our story</p>
        <h1 id="about-page-heading">From a family supper club to Chicago&rsquo;s Mediterranean icon</h1>
        <p>
          Learn how Little Lemon grew from weekend pop-ups into a full-service restaurant that still cooks the way our
          family taught us—big flavors, shared plates, and zero shortcuts.
        </p>
      </header>

      <AboutSection />
    </main>
  )
}


