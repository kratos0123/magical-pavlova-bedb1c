import { useState, useEffect, useRef } from 'react'
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom'
import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'
import { IoChatbubbleEllipsesOutline, IoSendOutline, IoCloseOutline } from 'react-icons/io5'
import './index.css'

import HomePage from './pages/HomePage'
import RoomsPage from './pages/RoomsPage'
import DiningPage from './pages/DiningPage'
import SpaPage from './pages/SpaPage'
import GalleryPage from './pages/GalleryPage'
import ContactPage from './pages/ContactPage'

const INITIAL_MESSAGES = [
  { from: 'agent', text: 'Welcome to Paradise Stay 🌟 How can I assist you today?', time: 'Just now' },
]

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // close menu on route change
  useEffect(() => { setMenuOpen(false) }, [pathname])

  const links = [
    { to: '/', label: 'Home' },
    { to: '/rooms', label: 'Rooms' },
    { to: '/dining', label: 'Dining' },
    { to: '/spa', label: 'Spa' },
    { to: '/gallery', label: 'Gallery' },
    { to: '/contact', label: 'Contact' },
  ]

  const isHome = pathname === '/'

  return (
    <nav className={`navbar ${scrolled || !isHome ? 'scrolled' : ''}`}>
      <Link className="navbar-logo" to="/">PARADISE STAY</Link>
      <ul className={`navbar-links ${menuOpen ? 'open' : ''}`}>
        {links.map(l => (
          <li key={l.to}>
            <Link
              to={l.to}
              className={pathname === l.to ? 'nav-active' : ''}
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
      <Link to="/contact" className="navbar-cta" id="nav-book-btn">Book Now</Link>
      <button
        className="nav-hamburger"
        id="nav-hamburger"
        onClick={() => setMenuOpen(o => !o)}
        aria-label="Toggle menu"
      >
        <span /><span /><span />
      </button>
    </nav>
  )
}

function LiveChat() {
  const [chatOpen, setChatOpen] = useState(false)
  const [messages, setMessages] = useState(INITIAL_MESSAGES)
  const [inputVal, setInputVal] = useState('')
  const messagesEndRef = useRef(null)

  useEffect(() => {
    if (chatOpen && messagesEndRef.current)
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' })
  }, [messages, chatOpen])

  const sendMessage = () => {
    if (!inputVal.trim()) return
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    setMessages(prev => [...prev, { from: 'user', text: inputVal, time: now }])
    setInputVal('')
    setTimeout(() => {
      const replies = [
        "Of course! I'll connect you with our reservations team right away.",
        "Absolutely, let me check availability for those dates.",
        "Great choice! Our concierge will be happy to assist you.",
        "I'll have that arranged within minutes. Is there anything else?",
      ]
      const reply = replies[Math.floor(Math.random() * replies.length)]
      setMessages(prev => [...prev, { from: 'agent', text: reply, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }])
    }, 1200)
  }

  return (
    <div className="fab-wrapper">
      {chatOpen && (
        <div className="chat-panel" id="chat-panel">
          <div className="chat-header">
            <div className="chat-header-info">
              <div className="chat-avatar">🤵</div>
              <div>
                <div className="chat-name">Paradise Stay Concierge</div>
                <div className="chat-status">● Online now</div>
              </div>
            </div>
            <button className="chat-close" id="chat-close-btn" onClick={() => setChatOpen(false)}>
              <IoCloseOutline />
            </button>
          </div>
          <div className="chat-messages">
            {messages.map((msg, i) => (
              <div className={`msg ${msg.from}`} key={i}>
                <div className="msg-bubble">{msg.text}</div>
                <span className="msg-time">{msg.time}</span>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
          <div className="chat-input-wrap">
            <input
              className="chat-input"
              id="chat-input"
              value={inputVal}
              onChange={e => setInputVal(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && sendMessage()}
              placeholder="Ask anything…"
            />
            <button className="chat-send" id="chat-send-btn" onClick={sendMessage}>
              <IoSendOutline />
            </button>
          </div>
        </div>
      )}
      <button className="fab" id="chat-fab" onClick={() => setChatOpen(o => !o)} aria-label="Live Chat">
        {chatOpen ? <IoCloseOutline /> : <IoChatbubbleEllipsesOutline />}
        {!chatOpen && <span className="fab-ping" />}
      </button>
    </div>
  )
}


export default function App() {
  return (
    <HashRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/rooms" element={<RoomsPage />} />
        <Route path="/dining" element={<DiningPage />} />
        <Route path="/spa" element={<SpaPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
      <LiveChat />
    </HashRouter>
  )
}
