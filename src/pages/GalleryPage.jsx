import { useState } from 'react'
import { IoCloseOutline, IoExpandOutline } from 'react-icons/io5'

// We reuse the existing generated images creatively for the gallery
const GALLERY_ITEMS = [
    { id: 1, img: '/hero.png', label: 'Arrival Experience', category: 'Hotel', span: 'wide' },
    { id: 2, img: '/room-suite.png', label: 'Presidential Suite', category: 'Rooms' },
    { id: 3, img: '/room-deluxe.png', label: 'Ocean Deluxe Room', category: 'Rooms' },
    { id: 4, img: '/dining.png', label: 'Aurelius Restaurant', category: 'Dining', span: 'wide' },
    { id: 5, img: '/spa.png', label: 'Spa Sanctuary', category: 'Spa' },
    { id: 6, img: '/room-standard.png', label: 'Standard Sanctuary', category: 'Rooms' },
    { id: 7, img: '/hero.png', label: 'Infinity Pool', category: 'Amenities' },
    { id: 8, img: '/spa.png', label: 'Treatment Room', category: 'Spa', span: 'wide' },
    { id: 9, img: '/dining.png', label: 'Private Dining', category: 'Dining' },
    { id: 10, img: '/room-suite.png', label: 'Suite Terrace', category: 'Rooms' },
]

const CATEGORIES = ['All', 'Hotel', 'Rooms', 'Dining', 'Spa', 'Amenities']

export default function GalleryPage() {
    const [activeCategory, setActiveCategory] = useState('All')
    const [lightbox, setLightbox] = useState(null)

    const filtered = activeCategory === 'All'
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter(g => g.category === activeCategory)

    return (
        <div className="page-wrapper">
            <div className="page-hero" style={{ backgroundImage: 'url(/hero.png)', minHeight: '50vh' }}>
                <div className="page-hero-overlay" />
                <div className="page-hero-content">
                    <span className="hero-eyebrow">Visual Journey</span>
                    <h1 className="page-hero-title">Our <em>Gallery</em></h1>
                    <p className="page-hero-desc">A curated glimpse into the world of Paradise Stay.</p>
                </div>
            </div>

            <section className="section">
                {/* Category Filter */}
                <div className="filter-bar" style={{ marginBottom: '2.5rem' }}>
                    {CATEGORIES.map(c => (
                        <button
                            key={c}
                            className={`filter-btn ${activeCategory === c ? 'active' : ''}`}
                            onClick={() => setActiveCategory(c)}
                            id={`gallery-filter-${c.toLowerCase()}`}
                        >
                            {c}
                        </button>
                    ))}
                </div>

                {/* Masonry-style grid */}
                <div className="gallery-grid">
                    {filtered.map(item => (
                        <div
                            key={item.id}
                            className={`gallery-item ${item.span === 'wide' ? 'wide' : ''}`}
                            id={`gallery-item-${item.id}`}
                            onClick={() => setLightbox(item)}
                        >
                            <img src={item.img} alt={item.label} />
                            <div className="gallery-item-overlay">
                                <div className="gallery-item-info">
                                    <span className="gallery-item-category">{item.category}</span>
                                    <span className="gallery-item-label">{item.label}</span>
                                </div>
                                <IoExpandOutline className="gallery-expand-icon" />
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Lightbox */}
            {lightbox && (
                <div className="lightbox" id="lightbox" onClick={() => setLightbox(null)}>
                    <div className="lightbox-inner" onClick={e => e.stopPropagation()}>
                        <button className="lightbox-close" id="lightbox-close" onClick={() => setLightbox(null)}>
                            <IoCloseOutline />
                        </button>
                        <img src={lightbox.img} alt={lightbox.label} className="lightbox-img" />
                        <div className="lightbox-caption">
                            <span className="gallery-item-category">{lightbox.category}</span>
                            <span className="gallery-item-label" style={{ fontSize: '1.1rem', color: 'var(--white)' }}>{lightbox.label}</span>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
