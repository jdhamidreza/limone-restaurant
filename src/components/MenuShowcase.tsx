const menuSections = [
  {
    title: 'Starters',
    items: [
      { name: 'Tomato sour', price: '$10', description: 'Roasted tomato bisque, basil oil' },
      { name: 'Cherry onion soup', price: '$10', description: 'Slow-cooked onions, sherry, gruyère toast' },
      { name: 'Crispy corn bites', price: '$10', description: 'Smoked paprika aioli, pickled shallots' }
    ]
  },
  {
    title: 'Salads',
    items: [
      { name: 'Guacamole salad', price: '$10', description: 'Avocado, grapefruit, cilantro-lime dressing' },
      { name: 'Chicken salad', price: '$10', description: 'Herb-roasted chicken, farro, citrus vinaigrette' }
    ]
  },
  {
    title: 'Main courses',
    items: [
      { name: 'Grilled fish & potatoes', price: '$10', description: 'Charred lemon, fennel pollen butter' },
      { name: 'Chicken and rice', price: '$10', description: 'Saffron pilaf, olives, spiced yogurt' },
      { name: 'Turkey & ham pie', price: '$10', description: 'Flaky crust, thyme gravy' },
      { name: 'Vegetable pasta', price: '$10', description: 'Sun gold tomatoes, basil pesto' }
    ]
  },
  {
    title: 'Desserts',
    items: [
      { name: 'Fruit and cream', price: '$5', description: 'Macadamia crumble, mint' },
      { name: 'Ice cream trio', price: '$5', description: 'Lemon verbena, pistachio, espresso' },
      { name: 'Strawberry cake', price: '$5', description: 'Mascarpone mousse, basil' }
    ]
  },
  {
    title: 'Drinks',
    items: [
      { name: 'Mineral water', price: '$2', description: 'Sparkling or still' },
      { name: 'House spritz', price: '$8', description: 'Citrus cordial, tonic, rosemary' },
      { name: 'Zero-proof tea', price: '$6', description: 'Cold brew hibiscus, ginger' }
    ]
  }
]

export function MenuShowcase() {
  return (
    <section className="menu-showcase" id="menu-section" aria-labelledby="menu-heading">
      <div className="menu-copy">
        <p className="eyebrow">Chef&rsquo;s picks</p>
        <h2 id="menu-heading">Menus designed for slow, memorable meals</h2>
        <p>
          Preview the dishes guests rave about most. Seasonal vegetables, citrus, and wood-fired mains headline every
          service.
        </p>

        <div className="menu-grid" role="list">
          {menuSections.map((section) => (
            <article key={section.title} className="menu-section-card" role="listitem">
              <header>
                <h3>{section.title}</h3>
              </header>
              <ul>
                {section.items.map((item) => (
                  <li key={item.name}>
                    <div>
                      <p className="menu-item-name">{item.name}</p>
                      <p className="menu-item-description">{item.description}</p>
                    </div>
                    <span className="menu-item-price">{item.price}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>

      <figure className="menu-visual">
        <img
          src="https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&w=900&q=80"
          alt="Little Lemon tasting menu on a rustic table with seasonal dishes"
          loading="lazy"
        />
        <figcaption>
          Daily from 12pm &mdash; 11pm · Book direct at <strong>089 12 456 78</strong>
        </figcaption>
      </figure>
    </section>
  )
}


