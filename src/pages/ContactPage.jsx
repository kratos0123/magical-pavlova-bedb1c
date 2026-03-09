import { useState } from 'react'
import { IoCallOutline, IoMailOutline, IoLocationOutline, IoCheckmarkCircleOutline } from 'react-icons/io5'

const CONTACT_DETAILS = [
    { icon: <IoCallOutline />, title: 'Phone', lines: ['+1 800 PARADISE (72723)', 'Available 24 hours'] },
    { icon: <IoMailOutline />, title: 'Email', lines: ['hello@paradisestay.com', 'reservations@paradisestay.com'] },
    { icon: <IoLocationOutline />, title: 'Address', lines: ['123 Serenity Lane', 'Maldives Atoll, MV 20114'] },
]

export default function ContactPage() {
    const [form, setForm] = useState({ name: '', email: '', phone: '', subject: 'Room Reservation', message: '' })
    const [submitted, setSubmitted] = useState(false)

    const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

    const handleSubmit = e => {
        e.preventDefault()
        setSubmitted(true)
    }

    return (
        <div className="page-wrapper">
            <div className="page-hero" style={{ backgroundImage: 'url(/hero.png)', minHeight: '50vh' }}>
                <div className="page-hero-overlay" />
                <div className="page-hero-content">
                    <span className="hero-eyebrow">Get in Touch</span>
                    <h1 className="page-hero-title"><em>Contact</em> Us</h1>
                    <p className="page-hero-desc">We're here to make your experience extraordinary.</p>
                </div>
            </div>

            <section className="section">
                <div className="contact-layout">
                    {/* Contact Info */}
                    <div className="contact-info-col">
                        <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '0.5rem' }}>We'd love to <em>hear from you</em></h2>
                        <div className="gold-line" style={{ margin: '1rem 0 2rem' }} />
                        <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: '2.5rem', fontSize: '0.9rem' }}>
                            Whether you're planning a stay, a private event, or simply have a question — our team is available around the clock to assist you with care and discretion.
                        </p>

                        {CONTACT_DETAILS.map((d, i) => (
                            <div key={i} className="contact-detail-card">
                                <div className="contact-detail-icon">{d.icon}</div>
                                <div>
                                    <strong className="contact-detail-title">{d.title}</strong>
                                    {d.lines.map((l, j) => <p key={j} className="contact-detail-line">{l}</p>)}
                                </div>
                            </div>
                        ))}

                        {/* Map placeholder */}
                        <div className="map-placeholder" id="map-placeholder">
                            <div className="map-pin">📍</div>
                            <p>Paradise Stay, Serenity Lane</p>
                            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Maldives Atoll</p>
                        </div>
                    </div>

                    {/* Form */}
                    <div className="contact-form-col">
                        {submitted ? (
                            <div className="form-success" id="form-success">
                                <IoCheckmarkCircleOutline className="success-icon" />
                                <h3>Message Sent!</h3>
                                <p>Thank you, {form.name}. Our concierge team will reach out to you at <strong>{form.email}</strong> within 2 hours.</p>
                                <button className="btn-primary" style={{ marginTop: '1.5rem' }} onClick={() => setSubmitted(false)}>Send Another</button>
                            </div>
                        ) : (
                            <form className="contact-form" id="contact-form" onSubmit={handleSubmit}>
                                <h3 className="form-title">Send a Message</h3>
                                <div className="form-row">
                                    <div className="form-field">
                                        <label>Full Name *</label>
                                        <input name="name" value={form.name} onChange={handleChange} placeholder="Your name" required id="input-name" />
                                    </div>
                                    <div className="form-field">
                                        <label>Email Address *</label>
                                        <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="your@email.com" required id="input-email" />
                                    </div>
                                </div>
                                <div className="form-row">
                                    <div className="form-field">
                                        <label>Phone Number</label>
                                        <input name="phone" value={form.phone} onChange={handleChange} placeholder="+1 000 000 0000" id="input-phone" />
                                    </div>
                                    <div className="form-field">
                                        <label>Subject</label>
                                        <select name="subject" value={form.subject} onChange={handleChange} id="input-subject">
                                            <option>Room Reservation</option>
                                            <option>Spa Booking</option>
                                            <option>Dining Reservation</option>
                                            <option>Private Event</option>
                                            <option>General Inquiry</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="form-field">
                                    <label>Message *</label>
                                    <textarea name="message" value={form.message} onChange={handleChange} rows={5} placeholder="Tell us how we can help you…" required id="input-message" />
                                </div>
                                <button type="submit" className="btn-primary" id="contact-submit-btn" style={{ width: '100%', marginTop: '0.5rem', padding: '1rem' }}>
                                    Send Message
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </section>
        </div>
    )
}
