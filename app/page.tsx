'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';

export default function FarmBrainWebsite() {
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isWaitlistOpen, setIsWaitlistOpen] = useState(false);
  const [waitlistStep, setWaitlistStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    role: '',
    location: '',
    screenshot: null as File | null,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [screenshotPreview, setScreenshotPreview] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isWaitlistOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
      setTimeout(() => {
        setWaitlistStep(1);
        setSubmitStatus('idle');
        setScreenshotPreview(null);
        setFormData({ name: '', email: '', phone: '', role: '', location: '', screenshot: null });
      }, 400);
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isWaitlistOpen]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData({ ...formData, screenshot: file });
      const reader = new FileReader();
      reader.onload = (ev) => setScreenshotPreview(ev.target?.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1800));
    console.log('Waitlist submission:', formData);
    setIsSubmitting(false);
    setSubmitStatus('success');
  };

  const openWaitlist = () => {
    setIsWaitlistOpen(true);
    setWaitlistStep(1);
  };

  return (
    <div className="min-h-screen bg-[#faf8f4] text-[#0a3d3d]" style={{ fontFamily: "'Jost', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Jost:wght@300;400;500;600&display=swap');

        .display { font-family: 'Cormorant Garamond', serif; }
        .body-font { font-family: 'Jost', sans-serif; }

        /* Fade in */
        .fade-enter {
          animation: fadeEnter 0.7s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        @keyframes fadeEnter {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .fade-enter-delay-1 { animation-delay: 0.1s; }
        .fade-enter-delay-2 { animation-delay: 0.25s; }
        .fade-enter-delay-3 { animation-delay: 0.4s; }
        .fade-enter-delay-4 { animation-delay: 0.55s; }
        .fade-enter-delay-5 { animation-delay: 0.7s; }

        /* Modal */
        .modal-backdrop {
          animation: backdropIn 0.35s ease both;
        }
        .modal-panel {
          animation: modalSlideIn 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .modal-exit .modal-backdrop {
          animation: backdropOut 0.3s ease both;
        }
        @keyframes backdropIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes backdropOut {
          from { opacity: 1; }
          to { opacity: 0; }
        }
        @keyframes modalSlideIn {
          from { opacity: 0; transform: translateY(40px) scale(0.97); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        /* Step transition */
        .step-enter {
          animation: stepIn 0.4s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        @keyframes stepIn {
          from { opacity: 0; transform: translateX(20px); }
          to { opacity: 1; transform: translateX(0); }
        }

        /* Progress bar */
        .progress-bar {
          transition: width 0.5s cubic-bezier(0.22, 1, 0.36, 1);
        }

        /* Hover reveal underline */
        .link-hover {
          position: relative;
        }
        .link-hover::after {
          content: '';
          position: absolute;
          bottom: -2px;
          left: 0;
          width: 0;
          height: 1px;
          background: currentColor;
          transition: width 0.3s ease;
        }
        .link-hover:hover::after { width: 100%; }

        /* Card hover */
        .card-hover {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .card-hover:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 40px rgba(10,61,61,0.1);
        }

        /* Grain overlay */
        .grain::before {
          content: '';
          position: fixed;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E");
          pointer-events: none;
          z-index: 1000;
          opacity: 0.4;
        }

        /* Input focus */
        .farm-input:focus {
          outline: none;
          border-color: #0a3d3d;
          box-shadow: 0 0 0 3px rgba(10,61,61,0.08);
        }

        /* Success check */
        .check-circle {
          animation: checkPop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) both;
        }
        @keyframes checkPop {
          from { transform: scale(0); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }

        /* Image skeleton */
        .img-bg {
          background: linear-gradient(135deg, #e8f0ef 0%, #d4e8e5 100%);
        }

        /* Divider ornament */
        .ornament {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          font-size: 11px;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: #0a3d3d;
          opacity: 0.5;
        }
        .ornament::before, .ornament::after {
          content: '';
          width: 40px;
          height: 1px;
          background: currentColor;
        }

        /* Marquee */
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .marquee-track {
          animation: marquee 22s linear infinite;
          display: flex;
          width: max-content;
        }
      `}</style>

      {/* ── NAVBAR ── */}
      <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${scrolled ? 'bg-[#0a3d3d]/80 backdrop-blur-md shadow-sm' : 'bg-[#0a3d3d]'}`}>
        <div className="max-w-7xl mx-auto px-6 md:px-10 xl:px-16">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex items-center ">
              <Image src="/images/logo.png" alt="FarmBrain" height={36} width={120} className="h-9 w-auto object-contain" />
            </div>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-10">
              {[['Solution', '#solution'], ['How It Works', '#how-it-works'], ['Why Different', '#difference'], ['Our Story', '#story']].map(([label, href]) => (
                <a key={label} href={href} className="link-hover text-sm font-medium text-white hover:text-gray-200 transition-colors tracking-wide">
                  {label}
                </a>
              ))}
            </nav>

            {/* CTA */}
            <div className="hidden md:flex items-center gap-4">
              <button onClick={openWaitlist} className="bg-[#faf8f4] text-[#0a3d3d] text-sm font-medium px-7 py-3 hover:bg-[#c9c5bd] transition-colors tracking-wide">
                Join Waitlist
              </button>
            </div>

            {/* Mobile hamburger */}
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden flex flex-col gap-1.5 p-2">
              <span className={`block h-px w-6 bg-white transition-all duration-300 ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block h-px w-6 bg-white transition-all duration-300 ${mobileMenuOpen ? 'opacity-0' : ''}`} />
              <span className={`block h-px w-6 bg-white transition-all duration-300 ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div className={`md:hidden transition-all duration-400 overflow-hidden ${mobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'} bg-[#faf8f4] border-t border-[#0a3d3d]/10`}>
          <div className="px-6 py-6 space-y-5">
            {[['Solution', '#solution'], ['How It Works', '#how-it-works'], ['Why Different', '#difference'], ['Our Story', '#story']].map(([label, href]) => (
              <a key={label} href={href} onClick={() => setMobileMenuOpen(false)} className="block text-sm font-medium text-[#0a3d3d]/80 tracking-wide">
                {label}
              </a>
            ))}
            <button onClick={() => { openWaitlist(); setMobileMenuOpen(false); }} className="w-full bg-[#0a3d3d] text-[#faf8f4] text-sm font-medium py-3 tracking-wide mt-2">
              Join Waitlist
            </button>
          </div>
        </div>
      </header>

      {/* ── HERO ── */}
      <section id="hero" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        {/* Background texture */}
        <div className="absolute inset-0 bg-[#faf8f4]" />
        <div className="absolute top-0 right-0 w-1/2 h-full bg-[#0a3d3d]/4 clip-right" style={{ clipPath: 'polygon(15% 0, 100% 0, 100% 100%, 0% 100%)' }} />

        <div className="relative max-w-7xl mx-auto px-6 md:px-10 xl:px-16 py-20 w-full">
          <div className="grid md:grid-cols-12 gap-12 lg:gap-20 items-center">
            <div className="md:col-span-6 lg:col-span-5">
              {mounted && (
                <>
                  <div className="ornament mb-8 fade-enter fade-enter-delay-1">
                    Nigeria's Agricultural Support Network
                  </div>
                  <h1 className="display text-[3.5rem] md:text-[4.5rem] lg:text-[5.5rem] font-light leading-[1.05] mb-6 fade-enter fade-enter-delay-2 text-[#0a3d3d]">
                    Expert farming<br />
                    <em>advice,</em><br />
                    when you need it.
                  </h1>
                  <p className="text-base md:text-lg leading-relaxed text-[#0a3d3d]/70 font-light mb-10 max-w-md fade-enter fade-enter-delay-3">
                    FarmBrain connects smallholder farmers to trusted agronomists and veterinarians through a simple chat. No app. No waiting. Just answers that work on the ground.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 fade-enter fade-enter-delay-4">
                    <button onClick={openWaitlist} className="bg-[#0a3d3d] text-[#faf8f4] px-8 py-4 text-sm font-medium tracking-widest uppercase hover:bg-[#0c4a4a] transition-colors">
                      Join the Waitlist
                    </button>
                    <a href="#how-it-works" className="border border-[#0a3d3d]/30 px-8 py-4 text-sm font-medium tracking-widest uppercase text-center hover:border-[#0a3d3d] transition-colors">
                      See How It Works
                    </a>
                  </div>
                </>
              )}
            </div>

            <div className="md:col-span-6 lg:col-span-7 relative">
              <div className={`relative ${mounted ? 'fade-enter fade-enter-delay-3' : ''}`}>
                {/* Main hero image */}
                <div className="aspect-4/3 overflow-hidden">
                  <Image
                    src="/images/pix1.jpg"
                    alt="Farmer in field"
                    width={800}
                    height={600}
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Floating stat card */}
                <div className="absolute -bottom-6 -left-6 bg-white shadow-xl p-5 border-l-4 border-[#0a3d3d] min-w-45">
                  <div className="display text-3xl font-semibold text-[#0a3d3d] leading-none mb-1">24/7</div>
                  <div className="text-xs text-[#0a3d3d]/60 font-medium tracking-wide uppercase">Always Available</div>
                </div>
                {/* Floating second card */}
                <div className="absolute -top-6 -right-4 bg-[#0a3d3d] text-white shadow-xl p-5 min-w-40">
                  <div className="display text-3xl font-light leading-none mb-1">5,000+</div>
                  <div className="text-xs opacity-70 font-medium tracking-wide uppercase">Farmers served per officer</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
          <span className="text-xs tracking-widest uppercase font-medium">Scroll</span>
          <div className="w-px h-12 bg-[#0a3d3d] relative overflow-hidden">
            <div className="absolute inset-0 bg-[#faf8f4] animate-[scrollDown_2s_ease-in-out_infinite]" style={{ animation: 'scrollDown 2s ease-in-out infinite' }} />
          </div>
        </div>
      </section>

      {/* ── MARQUEE STRIP ── */}
      <div className="bg-[#0a3d3d] text-white py-4 overflow-hidden">
        <div className="marquee-track">
          {Array(4).fill(['Crop Advice', '·', 'Livestock Health', '·', 'Soil Management', '·', 'Climate Alerts', '·', 'Market Readiness', '·', 'Pest Diagnosis', '·', 'Local Languages', '·', 'Voice Support', '·']).flat().map((item, i) => (
            <span key={i} className="text-xs font-medium tracking-[0.2em] uppercase px-4 opacity-80 whitespace-nowrap">{item}</span>
          ))}
        </div>
      </div>

      {/* ── STATS BAR ── */}
      <section className="bg-white border-b border-[#0a3d3d]/8 py-16 px-6 md:px-10 xl:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {[
              { num: '5,000–10,000', label: 'Farmers per extension officer in Nigeria' },
              { num: 'Text + Voice', label: 'Natural communication methods' },
              { num: '6+ Languages', label: 'Indigenous language support' },
              { num: 'Crops & Livestock', label: 'Complete farm coverage' },
            ].map((stat, i) => (
              <div key={i} className="border-l-2 border-[#0a3d3d]/20 pl-6">
                <div className="display text-2xl md:text-3xl font-medium text-[#0a3d3d] mb-2">{stat.num}</div>
                <div className="text-xs text-[#0a3d3d]/60 font-medium tracking-wide leading-relaxed">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROBLEM ── */}
      <section id="problem" className="py-24 md:py-32 px-6 md:px-10 xl:px-16 bg-[#faf8f4]">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-12 gap-12 lg:gap-20 items-start">
            <div className="md:col-span-5">
              <div className="ornament mb-8">The Challenge</div>
              <h2 className="display text-4xl md:text-5xl lg:text-6xl font-light leading-[1.1] mb-6">
                Farmers are<br />deciding in the dark.
              </h2>
              <p className="text-[#0a3d3d]/70 leading-relaxed font-light mb-8">
                Across Nigeria, one extension officer serves 5,000 to 10,000 farmers. Veterinary support is often unavailable or unaffordable. Advice arrives too late, or not at all. Crops fail. Livestock die. Families go hungry.
              </p>
              <p className="display text-xl italic text-[#0a3d3d]/50 border-l-2 border-[#0a3d3d]/20 pl-6">
                "It's not a lack of effort. It's a lack of access."
              </p>
            </div>
            <div className="md:col-span-7">
              <div className="aspect-5/4 overflow-hidden mb-6">
                <Image src="/images/green.jpg" alt="Farmers in rural Nigeria" width={700} height={560} className="w-full h-full object-cover" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { n: '01', t: 'Too few extension officers', d: 'Grossly outnumbered in every region' },
                  { n: '02', t: 'Inaccessible veterinary care', d: 'Rural livestock farmers left unsupported' },
                  { n: '03', t: 'Climate & pest pressure', d: 'Losses that better advice could prevent' },
                  { n: '04', t: 'Language barriers', d: "Knowledge locked in languages farmers don't use" },
                ].map((c) => (
                  <div key={c.n} className="bg-white border border-[#0a3d3d]/8 p-5 card-hover">
                    <div className="text-xs font-medium text-[#0a3d3d]/30 tracking-widest uppercase mb-2">{c.n}</div>
                    <div className="font-medium text-sm mb-1">{c.t}</div>
                    <div className="text-xs text-[#0a3d3d]/55 font-light leading-relaxed">{c.d}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SOLUTION ── */}
      <section id="solution" className="py-24 md:py-32 px-6 md:px-10 xl:px-16 bg-[#0a3d3d] text-white">
        <div className="max-w-7xl mx-auto">
          <div className="ornament mb-8 opacity-40!">Our Answer</div>
          <div className="grid md:grid-cols-12 gap-12 lg:gap-20 items-start mb-16">
            <div className="md:col-span-6">
              <h2 className="display text-4xl md:text-5xl lg:text-6xl font-light leading-[1.1]">
                A farm advisor<br />in your pocket.
              </h2>
            </div>
            <div className="md:col-span-6">
              <p className="text-lg font-light leading-relaxed opacity-80 mb-6">
                FarmBrain is a virtual extension service that lives where farmers already are—on chat platforms. It connects them to qualified agronomists and veterinarians, in their language, through voice or text.
              </p>
              <button onClick={openWaitlist} className="border border-white/40 text-white px-8 py-3.5 text-sm font-medium tracking-widest uppercase hover:bg-white/10 transition-colors">
                Get Early Access
              </button>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { title: 'Text, Voice & Image', desc: 'Farmers communicate however is easiest—type, speak, or photograph. No literacy required.' },
              { title: 'Six Indigenous Languages', desc: 'Yoruba, Hausa, Igbo, Pidgin and more. Understanding starts with language.' },
              { title: 'Photo Diagnosis', desc: 'Send a photo of a sick crop or animal. Our specialists identify the problem and recommend treatment.' },
              { title: 'Veterinary Guidance', desc: 'Livestock health support that goes far beyond what most farmers can access.' },
              { title: 'Human Specialist Network', desc: 'For complex cases, real extension officers and vets step in directly.' },
              { title: 'Works on WhatsApp', desc: 'No new app to install. No data plan required. Just the phone farmers already carry.' },
            ].map((f, i) => (
              <div key={i} className="border border-white/10 p-7 hover:border-white/30 transition-colors">
                <div className="w-8 h-px bg-white/40 mb-5" />
                <h3 className="font-medium text-lg mb-3">{f.title}</h3>
                <p className="text-sm font-light opacity-65 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="how-it-works" className="py-24 md:py-32 px-6 md:px-10 xl:px-16 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="ornament mb-8">The Process</div>
          <h2 className="display text-4xl md:text-5xl lg:text-6xl font-light leading-[1.1] mb-16 max-w-lg">
            Simple from start<br />to solution.
          </h2>

          <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-start">
            <div className="space-y-0 divide-y divide-[#0a3d3d]/8">
              {[
                { n: '01', t: 'Farmer starts a chat', d: 'Via WhatsApp or web browser. No download, no sign-up friction.' },
                { n: '02', t: 'Describes the problem', d: 'In any language, by voice or text. They can send a photo too.' },
                { n: '03', t: 'Expert analysis begins', d: 'Our specialist network reviews the query and pulls from a deep knowledge base tailored to Nigerian farming conditions.' },
                { n: '04', t: 'Clear, actionable advice', d: 'Treatment options, prevention steps, what to do next. No jargon.' },
                { n: '05', t: 'Human escalation if needed', d: 'Complex cases go straight to a qualified agronomist or veterinarian.' },
                { n: '06', t: 'Follow-up support', d: "The conversation doesn't end. FarmBrain checks in and keeps the farmer informed." },
              ].map((s) => (
                <div key={s.n} className="py-7 grid grid-cols-12 gap-4 group">
                  <div className="col-span-2 display text-4xl font-light text-[#0a3d3d]/15 group-hover:text-[#0a3d3d]/30 transition-colors">{s.n}</div>
                  <div className="col-span-10">
                    <h3 className="font-medium mb-2">{s.t}</h3>
                    <p className="text-sm text-[#0a3d3d]/60 font-light leading-relaxed">{s.d}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Chat screenshot mockup */}
            <div className="relative flex justify-center md:justify-end">
              <div className="w-full">
                <Image src='/images/chat.png' alt="" height={500} width={500} className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── IMAGE GALLERY ── */}
      <section className="py-24 md:py-32 px-6 md:px-10 xl:px-16 bg-[#faf8f4]">
        <div className="max-w-7xl mx-auto">
          <div className="ornament mb-8">In the Field</div>
          <h2 className="display text-4xl md:text-5xl font-light mb-14 max-w-md leading-[1.1]">
            Empowering farmers<br />across Nigeria.
          </h2>

          <div className="grid md:grid-cols-3 gap-4">
            <div className="md:col-span-2 aspect-video overflow-hidden">
              <Image src="/images/farmers-advice.JPG" alt="Farmers receiving advice" width={800} height={450} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="aspect-4/3 md:aspect-auto overflow-hidden">
              <Image src="/images/extension.JPG" alt="Extension officer with farmer" width={400} height={450} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="aspect-4/3 overflow-hidden">
              <Image src="/images/voice.jpg" alt="Voice interaction with FarmBrain" width={400} height={300} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="md:col-span-2 aspect-video overflow-hidden">
              <Image src="/images/header.png" alt="FarmBrain team" width={800} height={450} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </div>
          </div>
        </div>
      </section>

      {/* ── WHY DIFFERENT ── */}
      <section id="difference" className="py-24 md:py-32 px-6 md:px-10 xl:px-16 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="ornament mb-8">Our Difference</div>
          <div className="grid md:grid-cols-12 gap-12 lg:gap-20">
            <div className="md:col-span-4">
              <h2 className="display text-4xl md:text-5xl font-light leading-[1.1] mb-6">
                Built for<br />African<br />realities.
              </h2>
              <p className="text-[#0a3d3d]/65 font-light leading-relaxed mb-8">
                Not a tool designed somewhere else and adapted. Built from the ground up for low literacy, rural connectivity, and local trust.
              </p>
              <button onClick={openWaitlist} className="bg-[#0a3d3d] text-white px-7 py-3.5 text-sm font-medium tracking-widest uppercase hover:bg-[#0c4a4a] transition-colors">
                Join Waitlist
              </button>
            </div>
            <div className="md:col-span-8">
              <div className="grid sm:grid-cols-2 gap-6">
                {[
                  { t: 'Local Language First', d: 'Speak or write in Hausa, Yoruba, Igbo, Pidgin—and get clear answers back in the same language.' },
                  { t: 'Voice Before Text', d: 'Literacy barriers disappear when farmers can simply speak their question out loud.' },
                  { t: 'Photo-Based Diagnosis', d: 'Snap a photo of a sick plant or animal. Our specialists identify the issue accurately and fast.' },
                  { t: 'Crops and Livestock', d: 'One resource for every farmer—whether they grow maize or raise goats or both.' },
                  { t: 'Humans at the Heart', d: 'Technology that amplifies extension officers rather than replacing the human relationships farmers trust.' },
                  { t: 'No App Needed', d: 'WhatsApp and web access mean even basic smartphones with limited data can connect.' },
                ].map((d, i) => (
                  <div key={i} className="group border-t border-[#0a3d3d]/10 pt-6 hover:border-[#0a3d3d]/40 transition-colors">
                    <h3 className="font-semibold text-sm mb-2 tracking-wide">{d.t}</h3>
                    <p className="text-sm font-light text-[#0a3d3d]/60 leading-relaxed">{d.d}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TARGET USERS ── */}
      <section className="py-24 md:py-32 px-6 md:px-10 xl:px-16 bg-[#0a3d3d]/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
            <div>
              <div className="ornament mb-8">Who It's For</div>
              <h3 className="display text-3xl font-light mb-8">Primary Users</h3>
              <div className="space-y-4">
                {['Smallholder farmers', 'Rural and peri-urban farmers', 'Livestock producers', 'Youth and women in agriculture'].map((u) => (
                  <div key={u} className="flex items-center gap-4 py-3 border-b border-[#0a3d3d]/8">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0a3d3d] shrink-0" />
                    <span className="font-light text-sm">{u}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="display text-3xl font-light mb-8 md:mt-14">Partners & Collaborators</h3>
              <div className="space-y-4">
                {['Agricultural extension officers', 'Agribusinesses and cooperatives', 'NGOs and development projects', 'Government agricultural programs', 'Research and policy institutions'].map((u) => (
                  <div key={u} className="flex items-center gap-4 py-3 border-b border-[#0a3d3d]/8">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0a3d3d]/40 shrink-0" />
                    <span className="font-light text-sm">{u}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SDGs ── */}
      <section className="py-24 md:py-32 px-6 md:px-10 xl:px-16 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="ornament mb-8">Global Alignment</div>
          <h2 className="display text-4xl md:text-5xl font-light mb-6 max-w-xl leading-[1.1]">
            Tied to the world's most urgent goals.
          </h2>
          <p className="text-[#0a3d3d]/65 font-light mb-14 max-w-xl leading-relaxed">
            FarmBrain's work connects directly to the UN Sustainable Development Goals—reducing poverty, hunger, and climate vulnerability across African farming communities.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12">
            {[
              { img: '/images/images.png', n: 'SDG 1', t: 'No Poverty' },
              { img: '/images/images1.png', n: 'SDG 2', t: 'Zero Hunger' },
              { img: '/images/images2.png', n: 'SDG 8', t: 'Decent Work & Growth' },
              { img: '/images/images3.png', n: 'SDG 13', t: 'Climate Action' },
            ].map((s) => (
              <div key={s.n} className="card-hover group">
                <div className="aspect-square overflow-hidden mb-3">
                  <Image src={s.img} alt={s.t} width={200} height={200} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="text-[10px] font-medium tracking-widest uppercase text-[#0a3d3d]/40 mb-0.5">{s.n}</div>
                <div className="text-sm font-medium">{s.t}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PARTNERS ── */}
      <section className="py-20 md:py-28 px-6 md:px-10 xl:px-16 bg-[#faf8f4] border-t border-[#0a3d3d]/8">
        <div className="max-w-7xl mx-auto">
          <div className="ornament mb-8 justify-center">Partners & Organizations</div>
          <h2 className="display text-4xl md:text-5xl font-light text-center mb-4 leading-[1.1]">
            Organizations working<br />with us.
          </h2>
          <p className="text-[#0a3d3d]/60 font-light text-center mb-14 max-w-lg mx-auto leading-relaxed">
            We're proud to work alongside trusted partners who share our commitment to transforming agriculture across Africa.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 md:gap-12">
          {/* ImpactDriver */}
            <a
              href="https://impactdriver.org"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center gap-4 border border-[#0a3d3d]/10 hover:border-[#0a3d3d]/40 bg-white px-10 py-8 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 min-w-55"
            >
              <div className="h-14 flex items-center justify-center">
                {/* Logo placeholder — replace src with actual logo */}
                <Image
                  src="/images/image.png"
                  alt="JuniorForge"
                  width={160}
                  height={48}
                  className="h-10 w-auto object-contain opacity-80 group-hover:opacity-100 transition-opacity"
                />
              </div>
              <div className="w-8 h-px bg-[#0a3d3d]/20 group-hover:w-16 transition-all duration-300" />
              <span className="text-[10px] font-medium tracking-widest uppercase text-[#0a3d3d]/40 group-hover:text-[#0a3d3d]/60 transition-colors">
                impactdriver.org ↗
              </span>
            </a>
            {/* Divider on larger screens */}
            <div className="hidden sm:block w-px h-24 bg-[#0a3d3d]/10" />

            {/* JuniorForge */}
            <a
              href="https://juniorforge.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center gap-4 border border-[#0a3d3d]/10 hover:border-[#0a3d3d]/40 bg-white px-10 py-8 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 min-w-55"
            >
              <div className="h-14 flex items-center justify-center">
                {/* Logo placeholder — replace src with actual logo */}
                <Image
                  src="/images/juniorforge.png"
                  alt="JuniorForge"
                  width={160}
                  height={48}
                  className="w-auto object-contain opacity-80 group-hover:opacity-100 transition-opacity"
                />
              </div>
              <div className="w-8 h-px bg-[#0a3d3d]/20 group-hover:w-16 transition-all duration-300" />
              <span className="text-[10px] font-medium tracking-widest uppercase text-[#0a3d3d]/40 group-hover:text-[#0a3d3d]/60 transition-colors">
                juniorforge.com ↗
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* ── STORY ── */}
      <section id="story" className="py-24 md:py-32 px-6 md:px-10 xl:px-16 bg-[#faf8f4]">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-12 gap-12 lg:gap-20">
            <div className="md:col-span-5 md:order-2">
              <div className="aspect-3/4 overflow-hidden">
                <Image src="/images/farmers.JPG" alt="Farmers working" width={500} height={665} className="w-full h-full object-cover" />
              </div>
            </div>
            <div className="md:col-span-7 md:order-1">
              <div className="ornament mb-8">Our Story</div>
              <h2 className="display text-4xl md:text-5xl lg:text-6xl font-light leading-[1.1] mb-8">
                Born from a<br />simple question.
              </h2>
              <p className="text-lg font-light leading-relaxed text-[#0a3d3d]/70 mb-6">
                What if every farmer could speak to an extension officer whenever they needed—without waiting, traveling, or paying extra?
              </p>
              <p className="font-light leading-relaxed text-[#0a3d3d]/65 mb-8">
                FarmBrain was built by young African innovators working in climate-smart agriculture. Years of watching farmers struggle—not from lack of effort, but from lack of access—drove us here.
              </p>
              <div className="display text-2xl italic text-[#0a3d3d] mb-12 border-l-4 border-[#0a3d3d] pl-6">
                "This is not charity. It is infrastructure."
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                {[
                  { label: 'Mission', text: 'Democratize access to agricultural knowledge through expert support that meets farmers where they are.' },
                  { label: 'Vision', text: 'Every farmer—regardless of location or income—has instant access to trusted farm advice.' },
                  { label: 'Aim', text: 'Scale extension services through a human-backed advisory system that delivers timely, localized support.' },
                ].map((m) => (
                  <div key={m.label} className="bg-white p-5 border border-[#0a3d3d]/8">
                    <div className="text-[10px] font-medium tracking-widest uppercase text-[#0a3d3d]/40 mb-3">{m.label}</div>
                    <p className="text-sm font-light text-[#0a3d3d]/70 leading-relaxed">{m.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── OBJECTIVES ── */}
      <section className="py-24 md:py-32 px-6 md:px-10 xl:px-16 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="ornament mb-8">What We're Building Toward</div>
          <h2 className="display text-4xl md:text-5xl font-light mb-14 max-w-lg leading-[1.1]">Six clear goals.<br />One clear purpose.</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#0a3d3d]/8">
            {[
              "Increase farmers\u2019 access to extension services",
              'Improve decision-making at farm level',
              'Reduce crop and livestock losses',
              'Support climate-smart farming practices',
              'Empower extension officers with digital tools',
              'Strengthen data-driven agricultural planning',
            ].map((obj, i) => (
              <div key={i} className="bg-white p-8 hover:bg-[#0a3d3d]/3 transition-colors group">
                <div className="display text-5xl font-light text-[#0a3d3d]/10 group-hover:text-[#0a3d3d]/20 transition-colors mb-4">{String(i + 1).padStart(2, '0')}</div>
                <p className="font-light text-sm leading-relaxed text-[#0a3d3d]/70">{obj}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TEAM ── */}
      <section id="team" className="py-24 md:py-32 px-6 md:px-10 xl:px-16 bg-[#0a3d3d] text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-12 gap-12 lg:gap-20 items-center">
            <div className="md:col-span-6">
              <div className="ornament mb-8 opacity-35!">Our Team</div>
              <h2 className="display text-4xl md:text-5xl font-light leading-[1.1] mb-8">
                The people<br />behind FarmBrain.
              </h2>
              <p className="text-lg font-light opacity-75 mb-10 leading-relaxed">
                We're agricultural extension experts, climate-smart agriculture specialists, and youth-led innovators passionate about food systems.
              </p>
              <p className="display text-xl italic opacity-60 border-l border-white/30 pl-6">
                "Building tools that work for real farmers, not just reports."
              </p>
            </div>
            <div className="md:col-span-6">
              <div className="aspect-4/3 overflow-hidden">
                <Image src="/images/header.png" alt="FarmBrain team" width={600} height={450} className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA / WAITLIST SECTION ── */}
      <section id="access" className="py-24 md:py-32 px-6 md:px-10 xl:px-16 bg-[#faf8f4]">
        <div className="max-w-7xl mx-auto text-center">
          <div className="ornament mb-8 justify-center">Early Access</div>
          <h2 className="display text-5xl md:text-6xl lg:text-7xl font-light leading-[1.05] mb-6">
            Be the first<br />to get access.
          </h2>
          <p className="text-lg font-light text-[#0a3d3d]/65 max-w-xl mx-auto mb-12 leading-relaxed">
            We're onboarding our first wave of farmers, partners, and institutions. Join the waitlist and we'll reach out when we're ready for you.
          </p>
          <button onClick={openWaitlist} className="inline-flex items-center gap-3 bg-[#0a3d3d] text-white px-12 py-5 text-sm font-medium tracking-widest uppercase hover:bg-[#0c4a4a] transition-colors group">
            <span>Join the Waitlist</span>
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </button>
        </div>
      </section>

      {/* ── PARTNER BAR ── */}
      <section className="py-16 px-6 md:px-10 xl:px-16 bg-white border-t border-[#0a3d3d]/8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="display text-3xl font-light mb-4">Partner With FarmBrain</h3>
              <p className="text-sm font-light text-[#0a3d3d]/65 leading-relaxed mb-6">
                We collaborate with government agencies, NGOs, agribusinesses, and research institutions to scale access to quality farm advisory services.
              </p>
              <button onClick={openWaitlist} className="border border-[#0a3d3d] px-7 py-3 text-sm font-medium tracking-widest uppercase hover:bg-[#0a3d3d] hover:text-white transition-colors">
                Get In Touch
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {['Government Agencies', 'NGOs & Development Partners', 'Agribusinesses', 'Research Institutions'].map((p) => (
                <div key={p} className="border border-[#0a3d3d]/12 px-4 py-3 text-xs font-medium text-[#0a3d3d]/60 tracking-wide">
                  {p}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── WAITLIST MODAL ── */}
      {isWaitlistOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-[#0a3d3d]/60 backdrop-blur-sm modal-backdrop"
            onClick={() => setIsWaitlistOpen(false)}
          />

          {/* Panel */}
          <div className="modal-panel relative bg-[#faf8f4] w-full sm:max-w-lg sm:max-h-[90vh] overflow-hidden rounded-t-3xl sm:rounded-2xl flex flex-col shadow-2xl">
            {/* Progress bar */}
            {submitStatus !== 'success' && (
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-[#0a3d3d]/10">
                <div
                  className="h-full bg-[#0a3d3d] progress-bar"
                  style={{ width: waitlistStep === 1 ? '40%' : '80%' }}
                />
              </div>
            )}

            {/* Header */}
            <div className="px-7 pt-8 pb-5 flex items-start justify-between border-b border-[#0a3d3d]/8 shrink-0">
              <div>
                {submitStatus !== 'success' && (
                  <div className="text-[10px] font-medium tracking-widest uppercase text-[#0a3d3d]/40 mb-1">
                    Step {waitlistStep} of 2
                  </div>
                )}
                <h2 className="display text-3xl font-light text-[#0a3d3d]">
                  {submitStatus === 'success' ? "You\u2019re on the list." : waitlistStep === 1 ? 'Join the Waitlist' : 'A little more about you'}
                </h2>
              </div>
              <button
                onClick={() => setIsWaitlistOpen(false)}
                className="w-9 h-9 rounded-full bg-[#0a3d3d]/6 hover:bg-[#0a3d3d]/12 flex items-center justify-center transition-colors shrink-0 mt-1"
              >
                <span className="text-[#0a3d3d] text-lg leading-none">×</span>
              </button>
            </div>

            {/* Content */}
            <div className="overflow-y-auto flex-1 px-7 py-7">
              {submitStatus === 'success' ? (
                <div className="text-center py-8 step-enter">
                  <div className="check-circle w-16 h-16 rounded-full bg-[#0a3d3d] flex items-center justify-center mx-auto mb-6">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <h3 className="display text-2xl font-light mb-3">Welcome to FarmBrain.</h3>
                  <p className="text-sm font-light text-[#0a3d3d]/60 leading-relaxed">
                    You're on the early access list. We'll reach out as soon as we're ready to onboard you.
                  </p>
                </div>
              ) : waitlistStep === 1 ? (
                <div className="step-enter space-y-5">
                  <div>
                    <label className="block text-[10px] font-medium tracking-widest uppercase text-[#0a3d3d]/50 mb-2">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Your full name"
                      className="farm-input w-full border border-[#0a3d3d]/20 bg-white px-4 py-3 text-sm font-light focus:outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-medium tracking-widest uppercase text-[#0a3d3d]/50 mb-2">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="your@email.com"
                      className="farm-input w-full border border-[#0a3d3d]/20 bg-white px-4 py-3 text-sm font-light focus:outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-medium tracking-widest uppercase text-[#0a3d3d]/50 mb-2">WhatsApp Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+234..."
                      className="farm-input w-full border border-[#0a3d3d]/20 bg-white px-4 py-3 text-sm font-light focus:outline-none transition-all"
                    />
                  </div>
                  <button
                    onClick={() => { if (formData.name && formData.email) setWaitlistStep(2); }}
                    disabled={!formData.name || !formData.email}
                    className="w-full bg-[#0a3d3d] text-white py-4 text-sm font-medium tracking-widest uppercase hover:bg-[#0c4a4a] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    Continue →
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="step-enter space-y-5">
                  <div>
                    <label className="block text-[10px] font-medium tracking-widest uppercase text-[#0a3d3d]/50 mb-2">I'm joining as *</label>
                    <select
                      name="role"
                      value={formData.role}
                      onChange={handleInputChange}
                      required
                      className="farm-input w-full border border-[#0a3d3d]/20 bg-white px-4 py-3 text-sm font-light focus:outline-none transition-all appearance-none"
                    >
                      <option value="">Select your role</option>
                      <option value="farmer">Farmer</option>
                      <option value="extension">Extension Officer</option>
                      <option value="government">Government Agency</option>
                      <option value="ngo">NGO / Development Partner</option>
                      <option value="agribusiness">Agribusiness</option>
                      <option value="research">Research Institution</option>
                      <option value="investor">Investor</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-medium tracking-widest uppercase text-[#0a3d3d]/50 mb-2">State / Location</label>
                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleInputChange}
                      placeholder="e.g. Kano, Lagos, Plateau..."
                      className="farm-input w-full border border-[#0a3d3d]/20 bg-white px-4 py-3 text-sm font-light focus:outline-none transition-all"
                    />
                  </div>

                  {/* Screenshot upload slot */}
                  <div>
                    <label className="block text-[10px] font-medium tracking-widest uppercase text-[#0a3d3d]/50 mb-2">
                      Share a chat screenshot <span className="normal-case font-light tracking-normal">(optional)</span>
                    </label>
                    <div
                      onClick={() => fileInputRef.current?.click()}
                      className={`border-2 border-dashed transition-colors cursor-pointer ${screenshotPreview ? 'border-[#0a3d3d]/30' : 'border-[#0a3d3d]/15 hover:border-[#0a3d3d]/35'} p-4`}
                    >
                      {screenshotPreview ? (
                        <div className="relative">
                          <img src={screenshotPreview} alt="Screenshot preview" className="w-full max-h-48 object-contain" />
                          <button
                            type="button"
                            onClick={(e) => { e.stopPropagation(); setScreenshotPreview(null); setFormData({ ...formData, screenshot: null }); }}
                            className="absolute top-2 right-2 w-7 h-7 bg-[#0a3d3d] text-white rounded-full flex items-center justify-center text-xs"
                          >×</button>
                        </div>
                      ) : (
                        <div className="text-center py-4">
                          <div className="text-2xl mb-2 opacity-30">📷</div>
                          <p className="text-xs font-light text-[#0a3d3d]/50">Upload a screenshot of your FarmBrain conversation</p>
                          <p className="text-[10px] text-[#0a3d3d]/35 mt-1">PNG, JPG up to 5MB</p>
                        </div>
                      )}
                    </div>
                    <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
                  </div>

                  <div className="flex gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setWaitlistStep(1)}
                      className="px-5 py-4 border border-[#0a3d3d]/20 text-sm font-medium text-[#0a3d3d]/60 hover:border-[#0a3d3d]/40 transition-colors"
                    >
                      ← Back
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting || !formData.role}
                      className="flex-1 bg-[#0a3d3d] text-white py-4 text-sm font-medium tracking-widest uppercase hover:bg-[#0c4a4a] transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        <>
                          <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                          </svg>
                          <span>Joining...</span>
                        </>
                      ) : 'Secure My Spot'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ── FOOTER ── */}
      <footer className="bg-[#0a3d3d] text-white pt-16 pb-10 px-6 md:px-10 xl:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-10 mb-14">
            <div className="md:col-span-2">
              <Image src="/images/logo.png" alt="FarmBrain" height={36} width={120} className="h-9 w-auto object-contain mb-5" />
              <p className="text-sm font-light opacity-60 leading-relaxed max-w-xs">
                Trusted farm advisory, whenever farmers need it. Built by Africans, for Africa.
              </p>
            </div>
            <div>
              <div className="text-[10px] font-medium tracking-widest uppercase opacity-40 mb-5">Navigate</div>
              <div className="space-y-3 text-sm font-light opacity-70">
                {[['Solution', '#solution'], ['How It Works', '#how-it-works'], ['Why Different', '#difference'], ['Our Story', '#story']].map(([l, h]) => (
                  <div key={l}><a href={h} className="hover:opacity-100 transition-opacity link-hover">{l}</a></div>
                ))}
              </div>
            </div>
            <div>
              <div className="text-[10px] font-medium tracking-widest uppercase opacity-40 mb-5">Connect</div>
              <div className="space-y-3 text-sm font-light opacity-70">
                <div>WhatsApp</div>
                <div>Web Chat</div>
                <div>Email</div>
              </div>
              <button onClick={openWaitlist} className="mt-7 border border-white/30 px-6 py-2.5 text-xs font-medium tracking-widest uppercase hover:bg-white/10 transition-colors">
                Join Waitlist
              </button>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row justify-between gap-4 text-xs font-light opacity-40">
            <div>© 2026 FarmBrain. All rights reserved.</div>
            <div className="flex gap-6">
              <a href="#" className="hover:opacity-100 transition-opacity">Privacy</a>
              <a href="#" className="hover:opacity-100 transition-opacity">Terms</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}