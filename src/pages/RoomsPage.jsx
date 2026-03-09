import { useState } from 'react'
import { Link } from 'react-router-dom'
import { IoBedOutline, IoWifiOutline, IoRestaurantOutline, IoTvOutline, IoSnowOutline } from 'react-icons/io5'
import { MdPool, MdSpa, MdBalcony } from 'react-icons/md'

const ALL_ROOMS = [
    { id: 1, name: 'Presidential Suite', img: '/room-suite.png', price: 850, badge: 'Most Popular', type: 'Suite', size: '120 m²', desc: 'The pinnacle of luxury. Floor-to-ceiling panoramic windows, a private heated pool on your terrace, and dedicated butler service around the clock.', amenities: [{ icon: <IoBedOutline />, label: 'King Bed' }, { icon: <MdPool />, label: 'Private Pool' }, { icon: <MdBalcony />, label: 'Terrace' }, { icon: <IoWifiOutline />, label: 'Hi-Speed WiFi' }, { icon: <IoRestaurantOutline />, label: 'Butler Service' }] },
    { id: 2, name: 'Deluxe Ocean Room', img: '/room-deluxe.png', price: 420, badge: 'Sea View', type: 'Deluxe', size: '68 m²', desc: 'Wake up to endless ocean horizons. A private balcony, rainfall shower, and complimentary spa access make this a true sanctuary by the sea.', amenities: [{ icon: <IoBedOutline />, label: 'King Bed' }, { icon: <MdSpa />, label: 'Spa Access' }, { icon: <MdBalcony />, label: 'Balcony' }, { icon: <IoWifiOutline />, label: 'Hi-Speed WiFi' }, { icon: <IoTvOutline />, label: '4K Smart TV' }] },
    { id: 3, name: 'Standard Sanctuary', img: '/room-standard.png', price: 220, badge: 'Best Value', type: 'Standard', size: '42 m²', desc: 'Thoughtfully curated minimalist design paired with every modern comfort you need for a perfect stay.', amenities: [{ icon: <IoBedOutline />, label: 'Queen Bed' }, { icon: <IoRestaurantOutline />, label: 'Breakfast' }, { icon: <IoWifiOutline />, label: 'Hi-Speed WiFi' }, { icon: <IoTvOutline />, label: '4K Smart TV' }, { icon: <IoSnowOutline />, label: 'Climate Control' }] },
    { id: 4, name: 'Garden Villa', img: '/room-suite.png', price: 680, badge: 'Private Garden', type: 'Suite', size: '95 m²', desc: 'A private villa nestled in lush tropical gardens. Step out to your personal plunge pool surrounded by exotic blooms.', amenities: [{ icon: <IoBedOutline />, label: 'King Bed' }, { icon: <MdPool />, label: 'Plunge Pool' }, { icon: <MdBalcony />, label: 'Garden View' }, { icon: <IoWifiOutline />, label: 'Hi-Speed WiFi' }, { icon: <IoRestaurantOutline />, label: 'Breakfast' }] },
    { id: 5, name: 'Horizon Deluxe Room', img: '/room-deluxe.png', price: 380, badge: 'Panoramic', type: 'Deluxe', size: '55 m²', desc: 'Sweeping 180° views from every angle. A perfect blend of modern comfort and breathtaking natural beauty.', amenities: [{ icon: <IoBedOutline />, label: 'King Bed' }, { icon: <MdBalcony />, label: 'Balcony' }, { icon: <IoWifiOutline />, label: 'Hi-Speed WiFi' }, { icon: <IoTvOutline />, label: '4K Smart TV' }, { icon: <IoSnowOutline />, label: 'Climate Control' }] },
    { id: 6, name: 'Classic Room', img: '/room-standard.png', price: 180, badge: 'Cosy', type: 'Standard', size: '35 m²', desc: 'The ideal choice for a serene overnight stay. Refined simplicity with all the essentials for complete comfort.', amenities: [{ icon: <IoBedOutline />, label: 'Double Bed' }, { icon: <IoWifiOutline />, label: 'Hi-Speed WiFi' }, { icon: <IoTvOutline />, label: 'Smart TV' }, { icon: <IoSnowOutline />, label: 'Climate Control' }, { icon: <IoRestaurantOutline />, label: 'Room Service' }] },
]

const TYPES = ['All', 'Suite', 'Deluxe', 'Standard']

export default function RoomsPage() {
    const [filter, setFilter] = useState('All')

    const filtered = filter === 'All' ? ALL_ROOMS : ALL_ROOMS.filter(r => r.type === filter)

    return (
        <div className="page-wrapper">
            {/* Page Hero */}
            <div className="page-hero" style={{ backgroundImage: 'url(/room-suite.png)' }}>
                <div className="page-hero-overlay" />
                <div className="page-hero-content">
                    <span className="hero-eyebrow">Accommodations</span>
                    <h1 className="page-hero-title">Rooms &amp; <em>Suites</em></h1>
                    <p className="page-hero-desc">Six extraordinary spaces, each a world of its own.</p>
                </div>
            </div>

            <section className="section">
                {/* Filters */}
                <div className="filter-bar">
                    {TYPES.map(t => (
                        <button
                            key={t}
                            className={`filter-btn ${filter === t ? 'active' : ''}`}
                            onClick={() => setFilter(t)}
                            id={`filter-${t.toLowerCase()}`}
                        >
                            {t}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                <div className="rooms-grid" style={{ marginTop: '2.5rem' }}>
                    {filtered.map(room => (
                        <div className="room-card" key={room.id} id={`room-${room.id}`}>
                            <div className="room-card-img-wrap">
                                <img src={room.img} alt={room.name} />
                                <span className="room-badge">{room.badge}</span>
                            </div>
                            <div className="room-card-body">
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.4rem' }}>
                                    <h3 className="room-card-name" style={{ marginBottom: 0 }}>{room.name}</h3>
                                    <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.3rem' }}>{room.size}</span>
                                </div>
                                <p style={{ fontSize: '0.83rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>{room.desc}</p>
                                <div className="room-amenities">
                                    {room.amenities.map((a, i) => <span className="amenity" key={i}>{a.icon} {a.label}</span>)}
                                </div>
                                <div className="room-footer">
                                    <div className="room-price"><span>${room.price}</span>per night</div>
                                    <Link to="/contact" className="room-book-btn" style={{ textDecoration: 'none' }}>Reserve</Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA Banner */}
            <div className="cta-banner">
                <div className="cta-banner-inner">
                    <h2>Need help choosing?</h2>
                    <p>Our concierge team is available 24/7 to find the perfect room for you.</p>
                    <Link to="/contact" className="btn-primary" style={{ textDecoration: 'none' }}>Contact Concierge</Link>
                </div>
            </div>
        </div>
    )
}
