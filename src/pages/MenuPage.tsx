import { MenuShowcase } from '../components/MenuShowcase'

export function MenuPage() {
  return (
    <main className="page-content" aria-labelledby="menu-page-heading">
      <header className="page-header">
        <p className="eyebrow">Menus</p>
        <h1 id="menu-page-heading">Explore today&rsquo;s signature dishes and drinks</h1>
        <p>Our prix fixe menus rotate weekly. Here&rsquo;s a snapshot of what we&rsquo;re plating tonight.</p>
      </header>

      <MenuShowcase />
    </main>
  )
}


