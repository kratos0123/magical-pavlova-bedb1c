import { Link } from 'react-router-dom'
import { IoTimeOutline, IoCallOutline, IoLocationOutline } from 'react-icons/io5'

const VENUES = [
    {
        id: 'aurelius',
        name: 'Aurelius',
        tag: 'Fine Dining',
        img: '/dining.png',
        desc: 'A gastronomic journey through the finest flavours of the world. Chef-led tasting menus, paired with curated vintages from our 3,000-bottle cellar.',
        hours: 'Daily · 7pm – 11pm',
        highlights: ['7-Course Tasting Menu', 'Wine Pairing', 'Private Dining Room', 'Seasonal Menu'],
    },
    {
        id: 'skybar',
        name: 'Sky & Ember',
        tag: 'Rooftop Bar',
        img: '/hero.png',
        desc: 'Elevated cocktails served against an open sky. Our mixologists craft bespoke drinks using rare spirits and house-made infusions, high above the city.',
        hours: 'Daily · 5pm – 1am',
        highlights: ['Bespoke Cocktails', 'Live Jazz (Fri–Sat)', 'City Panorama', 'Tapas Menu'],
    },
]

const MENU_HIGHLIGHTS = [
    { name: 'Seared Wagyu Tenderloin', desc: 'A5 Japanese wagyu, black truffle jus, roasted garlic foam', price: '$98' },
    { name: 'Lobster Bisque', desc: 'Maine lobster, saffron cream, micro herbs, caviar pearls', price: '$42' },
    { name: 'Miso-Glazed Black Cod', desc: 'Yuzu beurre blanc, pickled daikon, crispy leeks', price: '$68' },
    { name: 'Chocolate Obsession', desc: 'Valrhona 70% dark, salted caramel, gold leaf, hazelnut praline', price: '$28' },
]

export default function DiningPage() {
    return (
        <div className="page-wrapper">
            <div className="page-hero" style={{ backgroundImage: 'url(/dining.png)' }}>
                <div className="page-hero-overlay" />
                <div className="page-hero-content">
                    <span className="hero-eyebrow">Culinary Excellence</span>
                    <h1 className="page-hero-title">Art of <em>Dining</em></h1>
                    <p className="page-hero-desc">Two extraordinary venues. One unforgettable culinary world.</p>
                </div>
            </div>

            {/* Venues */}
            <section className="section">
                <div className="section-header">
                    <span className="section-eyebrow">Our Venues</span>
                    <h2 className="section-title">Where Every Meal is a <em>Memory</em></h2>
                    <div className="gold-line" />
                </div>

                {VENUES.map((venue, i) => (
                    <div key={venue.id} className={`venue-row ${i % 2 !== 0 ? 'reverse' : ''}`}>
                        <div className="venue-img-wrap">
                            <img src={venue.img} alt={venue.name} className="venue-img" />
                            <span className="room-badge">{venue.tag}</span>
                        </div>
                        <div className="venue-content">
                            <h3 className="venue-name">{venue.name}</h3>
                            <p className="venue-desc">{venue.desc}</p>
                            <div className="venue-meta">
                                <span className="venue-hours"><IoTimeOutline /> {venue.hours}</span>
                            </div>
                            <div className="venue-highlights">
                                {venue.highlights.map((h, idx) => (
                                    <span key={idx} className="highlight-pill">{h}</span>
                                ))}
                            </div>
                            <Link to="/contact" className="btn-primary" style={{ textDecoration: 'none', display: 'inline-block', marginTop: '1.5rem' }}>
                                Reserve a Table
                            </Link>
                        </div>
                    </div>
                ))}
            </section>

            {/* Menu Highlights */}
            <section style={{ background: 'var(--dark-2)', padding: '5rem 3rem' }}>
                <div style={{ maxWidth: '900px', margin: '0 auto' }}>
                    <div className="section-header">
                        <span className="section-eyebrow">Aurelius Signatures</span>
                        <h2 className="section-title"><em>Menu</em> Highlights</h2>
                        <div className="gold-line" />
                    </div>
                    <div className="menu-grid">
                        {MENU_HIGHLIGHTS.map((item, i) => (
                            <div className="menu-card" key={i}>
                                <div className="menu-card-top">
                                    <h4 className="menu-item-name">{item.name}</h4>
                                    <span className="menu-item-price">{item.price}</span>
                                </div>
                                <p className="menu-item-desc">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact strip */}
            <div className="info-strip">
                <div className="info-strip-inner">
                    <div className="info-strip-item"><IoCallOutline /><div><strong>Reservations</strong><span>+1 800 PARADISE · ext 2</span></div></div>
                    <div className="info-strip-divider" />
                    <div className="info-strip-item"><IoTimeOutline /><div><strong>Aurelius Hours</strong><span>7pm – 11pm Daily</span></div></div>
                    <div className="info-strip-divider" />
                    <div className="info-strip-item"><IoLocationOutline /><div><strong>Location</strong><span>Level 3, Paradise Stay</span></div></div>
                </div>
            </div>
        </div>
    )
}
