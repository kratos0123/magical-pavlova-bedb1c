import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'
import {
    IoBedOutline, IoWifiOutline, IoRestaurantOutline,
    IoWaterOutline, IoFitnessOutline
} from 'react-icons/io5'
import { MdPool, MdSpa } from 'react-icons/md'

const ROOMS = [
    { id: 1, name: 'Presidential Suite', img: '/room-suite.png', price: 850, badge: 'Most Popular', desc: 'Floor-to-ceiling windows, private terrace, and butler service.', amenities: [{ icon: <IoBedOutline />, label: 'King Bed' }, { icon: <IoWifiOutline />, label: 'Hi-Speed WiFi' }, { icon: <MdPool />, label: 'Private Pool' }] },
    { id: 2, name: 'Deluxe Ocean Room', img: '/room-deluxe.png', price: 420, badge: 'Sea View', desc: 'Panoramic ocean vistas from an exclusive private balcony.', amenities: [{ icon: <IoBedOutline />, label: 'King Bed' }, { icon: <IoWifiOutline />, label: 'Hi-Speed WiFi' }, { icon: <MdSpa />, label: 'Spa Access' }] },
    { id: 3, name: 'Standard Sanctuary', img: '/room-standard.png', price: 220, badge: 'Best Value', desc: 'Elegant minimalist design with every modern amenity.', amenities: [{ icon: <IoBedOutline />, label: 'Queen Bed' }, { icon: <IoWifiOutline />, label: 'Hi-Speed WiFi' }, { icon: <IoRestaurantOutline />, label: 'Breakfast' }] },
]

const TESTIMONIALS = [
    { initials: 'AK', name: 'Aisha K.', loc: 'Dubai, UAE', text: '"An experience beyond words. The staff anticipated our every need. We will return every year."', rating: 5 },
    { initials: 'JR', name: 'James R.', loc: 'London, UK', text: '"The suite views at sunrise were breathtaking. Impeccable service from check-in to departure."', rating: 5 },
    { initials: 'SC', name: 'Sofia C.', loc: 'Milan, Italy', text: '"The spa and the rooftop pool — sheer perfection. A world-class retreat in every sense."', rating: 5 },
]

const AMENITY_STRIP = [
    { icon: <MdPool />, label: 'Infinity Pool' },
    { icon: <MdSpa />, label: 'Luxury Spa' },
    { icon: <IoRestaurantOutline />, label: 'Fine Dining' },
    { icon: <IoFitnessOutline />, label: 'Fitness Center' },
    { icon: <IoWaterOutline />, label: 'Beach Access' },
]

export default function HomePage() {
    const [scrollY, setScrollY] = useState(0)
    const [checkin, setCheckin] = useState(null)
    const [checkout, setCheckout] = useState(null)
    const [guests, setGuests] = useState('2 Adults')

    useEffect(() => {
        const handleScroll = () => setScrollY(window.scrollY)
        window.addEventListener('scroll', handleScroll, { passive: true })
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return (
        <>
            {/* Hero */}
            <section className="hero" id="hero">
                <div className="hero-bg" style={{ transform: `translateY(${scrollY * 0.35}px) scale(1.1)` }} />
                <div className="hero-overlay" />
                <div className="hero-content">
                    <span className="hero-eyebrow">A World of Distinction</span>
                    <h1 className="hero-title">Where Luxury<br />Meets <em>Serenity</em></h1>
                    <p className="hero-subtitle">Discover an oasis of refined elegance — where every detail is crafted for extraordinary moments.</p>
                    <div className="hero-actions">
                        <Link to="/rooms" className="btn-primary" style={{ textDecoration: 'none' }}>Explore Rooms</Link>
                        <Link to="/gallery" className="btn-secondary" style={{ textDecoration: 'none' }}>View Gallery</Link>
                    </div>
                </div>
                <div className="hero-scroll-hint">
                    <div className="scroll-line" />
                    <span>Scroll</span>
                </div>
            </section>

            {/* Booking Bar */}
            <div className="section" style={{ paddingTop: 0, paddingBottom: 0 }}>
                <div className="booking-bar" id="booking-bar">
                    <div className="booking-field">
                        <label>Check-in</label>
                        <DatePicker selected={checkin} onChange={setCheckin} placeholderText="Select date" minDate={new Date()} id="checkin-picker" />
                    </div>
                    <div className="booking-separator" />
                    <div className="booking-field">
                        <label>Check-out</label>
                        <DatePicker selected={checkout} onChange={setCheckout} placeholderText="Select date" minDate={checkin || new Date()} id="checkout-picker" />
                    </div>
                    <div className="booking-separator" />
                    <div className="booking-field">
                        <label>Guests</label>
                        <select value={guests} onChange={e => setGuests(e.target.value)} id="guests-select">
                            <option>1 Adult</option><option>2 Adults</option><option>2 Adults, 1 Child</option><option>2 Adults, 2 Children</option><option>Suite Package</option>
                        </select>
                    </div>
                    <div className="booking-submit">
                        <Link to="/rooms" className="btn-primary" style={{ textDecoration: 'none' }}>Check Availability</Link>
                    </div>
                </div>
            </div>

            {/* Amenities Strip */}
            <div className="amenities-strip" id="amenities">
                <div className="amenities-strip-inner">
                    {AMENITY_STRIP.map((a, i) => (
                        <div className="amenity-item" key={i}>
                            <div className="amenity-icon">{a.icon}</div>
                            <span className="amenity-label">{a.label}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Rooms */}
            <section className="section" id="rooms">
                <div className="section-header">
                    <span className="section-eyebrow">Accommodations</span>
                    <h2 className="section-title">Our <em>Signature</em> Rooms</h2>
                    <p className="section-desc">Each space thoughtfully designed for comfort, elegance, and unforgettable moments.</p>
                    <div className="gold-line" />
                </div>
                <div className="rooms-grid">
                    {ROOMS.map(room => (
                        <div className="room-card" key={room.id}>
                            <div className="room-card-img-wrap">
                                <img src={room.img} alt={room.name} />
                                <span className="room-badge">{room.badge}</span>
                            </div>
                            <div className="room-card-body">
                                <h3 className="room-card-name">{room.name}</h3>
                                <p style={{ fontSize: '0.83rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>{room.desc}</p>
                                <div className="room-amenities">
                                    {room.amenities.map((a, i) => <span className="amenity" key={i}>{a.icon} {a.label}</span>)}
                                </div>
                                <div className="room-footer">
                                    <div className="room-price"><span>${room.price}</span>per night</div>
                                    <Link to="/rooms" className="room-book-btn" style={{ textDecoration: 'none' }}>Reserve</Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <div style={{ textAlign: 'center', marginTop: '3rem' }}>
                    <Link to="/rooms" className="btn-primary" style={{ textDecoration: 'none' }}>View All Rooms</Link>
                </div>
            </section>

            {/* Testimonials */}
            <section className="testimonials-section" id="testimonials">
                <div className="section-header">
                    <span className="section-eyebrow">Guest Stories</span>
                    <h2 className="section-title">Words from Our <em>Guests</em></h2>
                    <div className="gold-line" />
                </div>
                <div className="testimonials-grid">
                    {TESTIMONIALS.map((t, i) => (
                        <div className="testimonial-card" key={i}>
                            <div className="stars">{'★'.repeat(t.rating)}</div>
                            <p className="testimonial-text">{t.text}</p>
                            <div className="testimonial-author">
                                <div className="author-avatar">{t.initials}</div>
                                <div><div className="author-name">{t.name}</div><div className="author-loc">{t.loc}</div></div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Footer */}
            <footer className="footer" id="contact">
                <div className="footer-inner">
                    <div className="footer-top">
                        <div>
                            <div className="footer-brand-logo">PARADISE STAY</div>
                            <p className="footer-tagline">A sanctuary of luxury, elegance, and world-class hospitality.</p>
                        </div>
                        <div className="footer-col"><h4>Navigate</h4><ul><li><Link to="/rooms">Rooms & Suites</Link></li><li><Link to="/dining">Dining</Link></li><li><Link to="/gallery">Gallery</Link></li></ul></div>
                        <div className="footer-col"><h4>Services</h4><ul><li><Link to="/spa">Spa & Wellness</Link></li><li><Link to="/dining">Fine Dining</Link></li><li><Link to="/contact">Events</Link></li></ul></div>
                        <div className="footer-col"><h4>Contact</h4><ul><li><a href="#">+1 800 PARADISE</a></li><li><a href="#">hello@paradisestay.com</a></li><li><a href="#">123 Serenity Lane, Maldives</a></li></ul></div>
                    </div>
                    <div className="footer-bottom">
                        <span>© 2026 Paradise Stay. All rights reserved.</span>
                        <span>Privacy · Terms · Cookies</span>
                    </div>
                </div>
            </footer>
        </>
    )
}
