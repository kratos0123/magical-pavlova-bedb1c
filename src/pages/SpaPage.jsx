import { useState } from 'react'
import { Link } from 'react-router-dom'
import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'
import { IoLeafOutline, IoFlowerOutline, IoWaterOutline, IoBodyOutline, IoTimeOutline } from 'react-icons/io5'

const TREATMENTS = [
    { icon: <IoBodyOutline />, name: 'Paradise Stay Signature Massage', duration: '90 min', price: '$220', desc: 'Our signature full-body massage blending Swedish, deep tissue, and hot stone techniques to melt away tension.' },
    { icon: <IoFlowerOutline />, name: 'Radiance Facial', duration: '60 min', price: '$160', desc: 'A customised facial using rare botanical extracts and 24-karat gold serums to unveil your natural glow.' },
    { icon: <IoWaterOutline />, name: 'Hydrotherapy Journey', duration: '75 min', price: '$195', desc: 'An immersive water therapy sequence using thermal pools, cold plunge circuits, and aroma steam rooms.' },
    { icon: <IoLeafOutline />, name: 'Ayurvedic Ritual', duration: '120 min', price: '$280', desc: 'A traditional Ayurvedic treatment with warm herbal oil, Shirodhara head therapy, and soothing Abhyanga massage.' },
    { icon: <IoBodyOutline />, name: 'Couples Harmony', duration: '90 min', price: '$420', desc: 'A shared sanctuary experience for two — side-by-side massages, champagne, and a private vitality pool.' },
    { icon: <IoFlowerOutline />, name: 'Body Sculpt & Glow', duration: '60 min', price: '$175', desc: 'Exfoliation, body wrap, and toning massage leaving skin silky, luminous, and re-energised.' },
]

const STATS = [
    { value: '12', label: 'Treatment Rooms' },
    { value: '6', label: 'Therapists' },
    { value: '4', label: 'Thermal Pools' },
    { value: '∞', label: 'Serenity' },
]

export default function SpaPage() {
    const [date, setDate] = useState(null)

    return (
        <div className="page-wrapper">
            <div className="page-hero" style={{ backgroundImage: 'url(/spa.png)' }}>
                <div className="page-hero-overlay" />
                <div className="page-hero-content">
                    <span className="hero-eyebrow">Wellness & Renewal</span>
                    <h1 className="page-hero-title">Spa &amp; <em>Serenity</em></h1>
                    <p className="page-hero-desc">A sanctuary of healing where ancient wisdom meets modern luxury.</p>
                </div>
            </div>

            {/* Stats */}
            <div className="spa-stats-bar">
                {STATS.map((s, i) => (
                    <div key={i} className="spa-stat">
                        <span className="spa-stat-value">{s.value}</span>
                        <span className="spa-stat-label">{s.label}</span>
                    </div>
                ))}
            </div>

            {/* Intro */}
            <section className="section" style={{ paddingBottom: '3rem' }}>
                <div style={{ maxWidth: '720px', margin: '0 auto', textAlign: 'center' }}>
                    <span className="section-eyebrow">Philosophy</span>
                    <h2 className="section-title">Restore Your <em>Inner Balance</em></h2>
                    <p className="section-desc" style={{ maxWidth: '100%', marginTop: '1rem' }}>
                        The Paradise Stay Spa draws from a lineage of healing traditions across the world — blending ancient Ayurvedic wisdom, Eastern energy work, and European hydrotherapy into a singular, transformative experience. Every treatment is tailored to you.
                    </p>
                    <div className="gold-line" />
                </div>
            </section>

            {/* Treatments */}
            <section style={{ background: 'var(--dark-2)', padding: '5rem 3rem' }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                    <div className="section-header">
                        <span className="section-eyebrow">Treatments</span>
                        <h2 className="section-title">Our <em>Signature</em> Rituals</h2>
                        <div className="gold-line" />
                    </div>
                    <div className="treatments-grid">
                        {TREATMENTS.map((t, i) => (
                            <div className="treatment-card" key={i} id={`treatment-${i + 1}`}>
                                <div className="treatment-icon">{t.icon}</div>
                                <h3 className="treatment-name">{t.name}</h3>
                                <p className="treatment-desc">{t.desc}</p>
                                <div className="treatment-footer">
                                    <span className="treatment-meta"><IoTimeOutline /> {t.duration}</span>
                                    <span className="treatment-price">{t.price}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Booking */}
            <section className="section">
                <div className="section-header">
                    <span className="section-eyebrow">Reservations</span>
                    <h2 className="section-title">Book Your <em>Ritual</em></h2>
                    <div className="gold-line" />
                </div>
                <div className="spa-booking-form">
                    <div className="booking-field">
                        <label>Preferred Date</label>
                        <DatePicker selected={date} onChange={setDate} placeholderText="Select date" minDate={new Date()} id="spa-date-picker" />
                    </div>
                    <div className="booking-field">
                        <label>Treatment</label>
                        <select id="spa-treatment-select">
                            {TREATMENTS.map((t, i) => <option key={i}>{t.name}</option>)}
                        </select>
                    </div>
                    <div className="booking-field">
                        <label>Time</label>
                        <select id="spa-time-select">
                            {['10:00 AM', '11:30 AM', '1:00 PM', '2:30 PM', '4:00 PM', '6:00 PM'].map(t => <option key={t}>{t}</option>)}
                        </select>
                    </div>
                    <button className="btn-primary" id="spa-book-btn">Request Booking</button>
                </div>
            </section>

            <div className="cta-banner">
                <div className="cta-banner-inner">
                    <h2>Spa Day Packages</h2>
                    <p>Combine treatments, meals and accommodation for the ultimate wellness retreat.</p>
                    <Link to="/contact" className="btn-primary" style={{ textDecoration: 'none' }}>View Packages</Link>
                </div>
            </div>
        </div>
    )
}
