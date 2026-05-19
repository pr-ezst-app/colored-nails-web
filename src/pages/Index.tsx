import { useState } from "react";
import Icon from "@/components/ui/icon";

const HERO_IMAGE = "https://cdn.ezst.app/projects/b9bd88a0-4071-4fb5-ab57-660ac9acb026/files/7ac0ff5e-5f53-4716-841e-21d645d6eb47.jpg";

const SERVICES = [
  { icon: "✨", name: "Acrylic Nails", desc: "Full sets & fills crafted with precision. Long-lasting, beautiful, customized to your shape and style.", price: "From $55" },
  { icon: "💅", name: "Nail Extensions", desc: "Add length and elegance with gel or acrylic extensions tailored to your desired look.", price: "From $65" },
  { icon: "🌸", name: "Gel Nails", desc: "High-gloss gel colour with a flawless finish that stays chip-free for weeks.", price: "From $45" },
  { icon: "🤍", name: "Manicure", desc: "Classic or spa manicure — hydrating, polished, perfect for daily wear or special occasions.", price: "From $30" },
  { icon: "🛁", name: "Pedicure", desc: "Treat your feet to a relaxing soak, exfoliation, and flawless colour finish.", price: "From $45" },
  { icon: "🌿", name: "Nail Removal", desc: "Safe, gentle removal of acrylics or gel with full nail health care and conditioning.", price: "From $20" },
];

const REVIEWS = [
  { name: "Sarah M.", rating: 5, text: "Absolutely love this place! My acrylics have never looked so good. The team is so skilled and gentle — I won't go anywhere else.", tag: "Acrylic Nails" },
  { name: "Priya K.", rating: 5, text: "The cleanest nail salon I've been to in Brampton. Super professional, beautiful results every single time. 100% recommend!", tag: "Gel Nails" },
  { name: "Jessica L.", rating: 5, text: "Women-owned and it shows — they truly care about every detail. My pedicure was so relaxing I almost fell asleep!", tag: "Pedicure" },
  { name: "Aisha T.", rating: 5, text: "Amazing service and such a welcoming vibe. They took their time to get my nail shape exactly right. Booking again next week!", tag: "Nail Extensions" },
  { name: "Natalie R.", rating: 5, text: "The attention to detail here is unmatched. My nails look runway-ready every time. Best salon in Brampton, no contest.", tag: "Manicure" },
  { name: "Maya C.", rating: 5, text: "So gentle with removal — I was nervous but they made it painless and my nails are in perfect condition. Thank you!!", tag: "Nail Removal" },
];

const TIME_SLOTS = ["10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM", "6:00 PM"];

export default function Index() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const openBooking = (service = "") => {
    setSelectedService(service);
    setBookingOpen(true);
    setSubmitted(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: "'DM Sans', sans-serif" }}>

      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-pink-100">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2">
            <span style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-2xl font-light tracking-wide text-rose-700">
              Colored Nails
            </span>
            <span className="text-xs font-light text-rose-400 tracking-[0.2em] uppercase mt-1">Studio</span>
          </a>
          <div className="hidden md:flex items-center gap-8">
            {["About", "Services", "Reviews", "Contact"].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="nav-link text-sm font-light tracking-wide text-stone-600 hover:text-rose-600 transition-colors">
                {item}
              </a>
            ))}
            <button
              onClick={() => openBooking()}
              className="bg-rose-600 text-white text-sm font-light px-6 py-2.5 rounded-full hover:bg-rose-700 transition-all duration-200 hover:shadow-md"
            >
              Book Now
            </button>
          </div>
          <button className="md:hidden text-stone-600" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <Icon name={mobileMenuOpen ? "X" : "Menu"} size={22} />
          </button>
        </div>
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-pink-100 px-6 py-4 flex flex-col gap-4">
            {["About", "Services", "Reviews", "Contact"].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-light text-stone-600 hover:text-rose-600 transition-colors py-1">
                {item}
              </a>
            ))}
            <button onClick={() => { openBooking(); setMobileMenuOpen(false); }}
              className="bg-rose-600 text-white text-sm font-light px-6 py-2.5 rounded-full text-center mt-1">
              Book Now
            </button>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={HERO_IMAGE} alt="Luxury nail salon" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 to-white/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-white/60 via-transparent to-transparent" />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto px-6 pt-24">
          <div className="max-w-xl">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-xs tracking-[0.3em] uppercase text-rose-500 font-light">Brampton, Ontario</span>
              <div className="h-px w-12 bg-gradient-to-r from-rose-300 to-transparent" />
            </div>
            <h1
              className="text-6xl md:text-7xl font-light leading-[1.05] text-stone-800 mb-6 animate-fade-up"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              Luxury Nail Care<br />
              <em className="text-rose-600">in Brampton</em>
            </h1>
            <p className="text-stone-500 text-lg font-light leading-relaxed mb-8">
              Experience the art of flawless nails. Premium services,<br className="hidden md:block" />
              a relaxing atmosphere, and results that speak for themselves.
            </p>
            <div className="flex flex-wrap gap-4">
              <button onClick={() => openBooking()}
                className="bg-rose-600 text-white px-8 py-3.5 rounded-full font-light tracking-wide hover:bg-rose-700 transition-all duration-200 hover:shadow-lg hover:shadow-rose-200 text-sm">
                Book Your Appointment
              </button>
              <a href="#services"
                className="border border-rose-200 text-rose-700 px-8 py-3.5 rounded-full font-light tracking-wide hover:bg-rose-50 transition-all duration-200 text-sm">
                View Services
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-4 mt-10">
              <div className="flex items-center gap-1.5">
                <div className="flex">
                  {[1,2,3,4,5].map(i => (
                    <span key={i} className="text-amber-400 text-sm">★</span>
                  ))}
                </div>
                <span className="text-sm font-light text-stone-600 ml-1">4.9 stars</span>
              </div>
              <div className="h-4 w-px bg-stone-200" />
              <span className="text-sm font-light text-stone-500">100+ happy clients</span>
              <div className="h-4 w-px bg-stone-200" />
              <span className="text-sm font-light text-stone-500">Women-owned ✦</span>
            </div>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <Icon name="ChevronDown" size={20} className="text-rose-300" />
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-24 bg-gradient-to-b from-white to-rose-50/40">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-xs tracking-[0.3em] uppercase text-rose-500 font-light mb-4">Our Story</p>
              <h2 style={{ fontFamily: "'Cormorant Garamond', serif" }}
                className="text-5xl font-light text-stone-800 leading-tight mb-6">
                Beauty crafted with<br /><em className="text-rose-600">care & intention</em>
              </h2>
              <p className="text-stone-500 font-light leading-relaxed mb-5">
                Colored Nails Studio is a proudly women-owned nail salon in the heart of Brampton. We believe every client deserves a luxurious, welcoming experience — whether it's your first visit or your fiftieth.
              </p>
              <p className="text-stone-500 font-light leading-relaxed mb-8">
                Our talented team is known for their gentle touch, meticulous attention to detail, and passion for nail artistry. From a simple manicure to full acrylic sets, we take pride in delivering results that make you feel confident and beautiful.
              </p>
              <div className="grid grid-cols-3 gap-6">
                {[
                  { number: "4.9★", label: "Average Rating" },
                  { number: "100+", label: "Happy Clients" },
                  { number: "6+", label: "Services" },
                ].map(stat => (
                  <div key={stat.label} className="text-center p-4 bg-white rounded-2xl shadow-sm border border-rose-100">
                    <div style={{ fontFamily: "'Cormorant Garamond', serif" }}
                      className="text-3xl font-light text-rose-600 mb-1">{stat.number}</div>
                    <div className="text-xs text-stone-400 font-light tracking-wide">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-32 h-32 bg-rose-100 rounded-full opacity-50" />
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-pink-100 rounded-full opacity-60" />
              <div className="relative bg-gradient-to-br from-rose-100 to-pink-50 rounded-3xl p-8 text-center">
                <div className="text-6xl mb-4">💅</div>
                <p style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  className="text-2xl font-light text-stone-700 italic leading-relaxed">
                  "Every detail matters. Every client deserves to feel like a queen."
                </p>
                <div className="mt-6 flex items-center justify-center gap-2">
                  <div className="h-px w-8 bg-rose-300" />
                  <p className="text-xs tracking-[0.2em] uppercase text-rose-400 font-light">Colored Nails Studio</p>
                  <div className="h-px w-8 bg-rose-300" />
                </div>
                <div className="mt-6 flex flex-wrap gap-2 justify-center">
                  {["Women-Owned", "Welcoming", "Skilled", "Gentle", "Detail-Oriented"].map(tag => (
                    <span key={tag} className="bg-white text-rose-600 text-xs font-light px-3 py-1 rounded-full border border-rose-100">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-xs tracking-[0.3em] uppercase text-rose-500 font-light mb-4">What We Offer</p>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif" }}
              className="text-5xl font-light text-stone-800 mb-4">
              Our Services
            </h2>
            <div className="flourish mt-4">
              <span className="text-rose-300 text-lg">✦</span>
            </div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((s) => (
              <div key={s.name} className="service-card bg-gradient-to-br from-white to-rose-50/50 border border-rose-100/80 rounded-3xl p-7 cursor-pointer group"
                onClick={() => openBooking(s.name)}>
                <div className="text-4xl mb-4">{s.icon}</div>
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  className="text-2xl font-light text-stone-800 mb-2">{s.name}</h3>
                <p className="text-stone-500 font-light text-sm leading-relaxed mb-4">{s.desc}</p>
                <div className="flex items-center justify-between">
                  <span className="text-rose-600 font-light text-sm">{s.price}</span>
                  <span className="text-rose-400 text-xs group-hover:translate-x-1 transition-transform inline-block">Book →</span>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <button onClick={() => openBooking()}
              className="bg-rose-600 text-white px-10 py-3.5 rounded-full font-light tracking-wide hover:bg-rose-700 transition-all duration-200 hover:shadow-lg hover:shadow-rose-200 text-sm">
              Book Any Service
            </button>
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section id="reviews" className="py-24 bg-gradient-to-b from-rose-50/40 to-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-xs tracking-[0.3em] uppercase text-rose-500 font-light mb-4">Client Love</p>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif" }}
              className="text-5xl font-light text-stone-800 mb-3">
              What Our Clients Say
            </h2>
            <div className="flex items-center justify-center gap-2 mt-4">
              <div className="flex">
                {[1,2,3,4,5].map(i => <span key={i} className="text-amber-400 text-xl">★</span>)}
              </div>
              <span style={{ fontFamily: "'Cormorant Garamond', serif" }}
                className="text-4xl font-light text-stone-700 ml-2">4.9</span>
              <span className="text-stone-400 font-light text-sm ml-1">/ 5.0 overall rating</span>
            </div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {REVIEWS.map((r) => (
              <div key={r.name} className="review-card bg-white border border-rose-100 rounded-3xl p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex">
                    {Array.from({ length: r.rating }).map((_, i) => (
                      <span key={i} className="text-amber-400 text-sm">★</span>
                    ))}
                  </div>
                  <span className="text-xs font-light text-rose-400 bg-rose-50 px-3 py-1 rounded-full">{r.tag}</span>
                </div>
                <p className="text-stone-600 font-light text-sm leading-relaxed mb-4">"{r.text}"</p>
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-rose-200 to-pink-200 flex items-center justify-center text-xs text-rose-600 font-light">
                    {r.name[0]}
                  </div>
                  <span className="text-stone-500 text-xs font-light">{r.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INSTAGRAM */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="text-xs tracking-[0.3em] uppercase text-rose-500 font-light mb-4">Follow Our Work</p>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif" }}
            className="text-4xl font-light text-stone-800 mb-3">
            Find Us on Instagram
          </h2>
          <p className="text-stone-400 font-light text-sm mb-8">See our latest nail art, client results & behind-the-scenes moments.</p>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-gradient-to-r from-rose-500 via-pink-500 to-orange-400 text-white px-8 py-3.5 rounded-full font-light text-sm hover:shadow-lg hover:shadow-rose-200 transition-all duration-200 hover:scale-105">
            <Icon name="Instagram" size={16} />
            @colorednailsstudio
          </a>
          <div className="mt-10 grid grid-cols-3 md:grid-cols-6 gap-3">
            {["🌸","💅","✨","🤍","🌷","💎"].map((emoji, i) => (
              <div key={i} className="aspect-square bg-gradient-to-br from-rose-100 via-pink-50 to-orange-50 rounded-2xl flex items-center justify-center text-3xl hover:scale-105 transition-transform cursor-pointer border border-rose-100/60">
                {emoji}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-24 bg-gradient-to-b from-rose-50/60 to-rose-100/30">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-xs tracking-[0.3em] uppercase text-rose-500 font-light mb-4">Find Us</p>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif" }}
              className="text-5xl font-light text-stone-800">
              Visit the Studio
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              { icon: "MapPin", label: "Address", value: "10 Lagerfeld Dr,\nBrampton, ON", href: "https://maps.google.com/?q=10+Lagerfeld+Dr+Brampton" },
              { icon: "Phone", label: "Phone", value: "437-329-9803", href: "tel:4373299803" },
              { icon: "Clock", label: "Hours", value: "Mon–Sat: 10am – 7pm\nSun: 11am – 5pm", href: null },
            ].map(item => (
              <div key={item.label} className="bg-white rounded-3xl p-7 text-center shadow-sm border border-rose-100 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-rose-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name={item.icon} size={20} className="text-rose-500" />
                </div>
                <p className="text-xs tracking-[0.2em] uppercase text-stone-400 font-light mb-2">{item.label}</p>
                {item.href ? (
                  <a href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined}
                    className="text-stone-700 font-light text-sm leading-relaxed hover:text-rose-600 transition-colors whitespace-pre-line">
                    {item.value}
                  </a>
                ) : (
                  <p className="text-stone-700 font-light text-sm leading-relaxed whitespace-pre-line">{item.value}</p>
                )}
              </div>
            ))}
          </div>
          <div className="text-center">
            <p style={{ fontFamily: "'Cormorant Garamond', serif" }}
              className="text-2xl font-light text-stone-600 italic mb-6">
              Ready for your best nails yet?
            </p>
            <button onClick={() => openBooking()}
              className="bg-rose-600 text-white px-12 py-4 rounded-full font-light tracking-widest text-sm hover:bg-rose-700 transition-all duration-200 hover:shadow-xl hover:shadow-rose-200 uppercase">
              Book Now
            </button>
            <p className="text-stone-400 font-light text-xs mt-4">Or call us at <a href="tel:4373299803" className="text-rose-500 hover:underline">437-329-9803</a></p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-stone-900 text-white py-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <span style={{ fontFamily: "'Cormorant Garamond', serif" }} className="text-2xl font-light text-rose-300">
                Colored Nails Studio
              </span>
              <p className="text-stone-500 font-light text-xs mt-1">10 Lagerfeld Dr, Brampton, Ontario</p>
            </div>
            <div className="flex items-center gap-6">
              {["About", "Services", "Reviews", "Contact"].map(item => (
                <a key={item} href={`#${item.toLowerCase()}`}
                  className="text-stone-400 hover:text-rose-300 transition-colors font-light text-sm">
                  {item}
                </a>
              ))}
            </div>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 text-stone-400 hover:text-rose-300 transition-colors font-light text-sm">
              <Icon name="Instagram" size={16} />
              Instagram
            </a>
          </div>
          <div className="border-t border-stone-800 mt-8 pt-6 text-center">
            <p className="text-stone-600 font-light text-xs">© 2026 Colored Nails Studio. All rights reserved. Brampton, Ontario.</p>
          </div>
        </div>
      </footer>

      {/* BOOKING MODAL */}
      {bookingOpen && (
        <div className="fixed inset-0 z-50 modal-backdrop flex items-center justify-center p-4"
          onClick={(e) => { if (e.target === e.currentTarget) setBookingOpen(false); }}>
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden animate-fade-in">
            <div className="bg-gradient-to-r from-rose-600 to-pink-500 p-6 relative">
              <button onClick={() => setBookingOpen(false)}
                className="absolute top-4 right-4 text-white/70 hover:text-white transition-colors">
                <Icon name="X" size={20} />
              </button>
              <h3 style={{ fontFamily: "'Cormorant Garamond', serif" }}
                className="text-3xl font-light text-white">Book an Appointment</h3>
              <p className="text-rose-100 font-light text-sm mt-1">Colored Nails Studio · Brampton</p>
            </div>
            {!submitted ? (
              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <div>
                  <label className="text-xs tracking-[0.15em] uppercase text-stone-400 font-light block mb-2">Your Name</label>
                  <input type="text" required value={name} onChange={e => setName(e.target.value)}
                    placeholder="Jane Smith"
                    className="w-full border border-rose-100 rounded-xl px-4 py-3 font-light text-sm text-stone-700 focus:outline-none focus:border-rose-400 transition-colors placeholder:text-stone-300" />
                </div>
                <div>
                  <label className="text-xs tracking-[0.15em] uppercase text-stone-400 font-light block mb-2">Phone Number</label>
                  <input type="tel" required value={phone} onChange={e => setPhone(e.target.value)}
                    placeholder="(416) 000-0000"
                    className="w-full border border-rose-100 rounded-xl px-4 py-3 font-light text-sm text-stone-700 focus:outline-none focus:border-rose-400 transition-colors placeholder:text-stone-300" />
                </div>
                <div>
                  <label className="text-xs tracking-[0.15em] uppercase text-stone-400 font-light block mb-2">Service</label>
                  <select value={selectedService} onChange={e => setSelectedService(e.target.value)} required
                    className="w-full border border-rose-100 rounded-xl px-4 py-3 font-light text-sm text-stone-700 focus:outline-none focus:border-rose-400 transition-colors bg-white">
                    <option value="">Select a service...</option>
                    {SERVICES.map(s => <option key={s.name} value={s.name}>{s.name}</option>)}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs tracking-[0.15em] uppercase text-stone-400 font-light block mb-2">Date</label>
                    <input type="date" required min={today} value={selectedDate} onChange={e => setSelectedDate(e.target.value)}
                      className="w-full border border-rose-100 rounded-xl px-4 py-3 font-light text-sm text-stone-700 focus:outline-none focus:border-rose-400 transition-colors" />
                  </div>
                  <div>
                    <label className="text-xs tracking-[0.15em] uppercase text-stone-400 font-light block mb-2">Time</label>
                    <select value={selectedTime} onChange={e => setSelectedTime(e.target.value)} required
                      className="w-full border border-rose-100 rounded-xl px-4 py-3 font-light text-sm text-stone-700 focus:outline-none focus:border-rose-400 transition-colors bg-white">
                      <option value="">Select...</option>
                      {TIME_SLOTS.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                </div>
                <button type="submit"
                  className="w-full bg-rose-600 text-white py-3.5 rounded-xl font-light tracking-wide hover:bg-rose-700 transition-colors text-sm mt-2">
                  Confirm Booking Request
                </button>
                <p className="text-center text-stone-400 font-light text-xs">
                  Or call us at <a href="tel:4373299803" className="text-rose-500 hover:underline">437-329-9803</a>
                </p>
              </form>
            ) : (
              <div className="p-8 text-center">
                <div className="text-5xl mb-4">🌸</div>
                <h4 style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  className="text-3xl font-light text-stone-800 mb-3">Thank You, {name}!</h4>
                <p className="text-stone-500 font-light text-sm leading-relaxed mb-2">
                  Your booking request for <strong className="text-rose-600 font-light">{selectedService}</strong> on{" "}
                  <strong className="text-rose-600 font-light">{selectedDate}</strong> at{" "}
                  <strong className="text-rose-600 font-light">{selectedTime}</strong> has been received.
                </p>
                <p className="text-stone-400 font-light text-xs mb-6">We'll confirm your appointment shortly via phone.</p>
                <button onClick={() => setBookingOpen(false)}
                  className="bg-rose-600 text-white px-8 py-3 rounded-full font-light text-sm hover:bg-rose-700 transition-colors">
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
