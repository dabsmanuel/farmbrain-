'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

export default function FarmBrainWebsite() {
  const [mounted, setMounted] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    role: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  useEffect(() => {
    setMounted(true);
    
    const handleScroll = () => {
      const sections = ['hero', 'problem', 'solution', 'how-it-works', 'capabilities', 'difference', 'story', 'team', 'access'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isModalOpen]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Here you would typically send the data to your backend
    console.log('Form submitted:', formData);

    setIsSubmitting(false);
    setSubmitStatus('success');

    // Reset form and close modal after success
    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        organization: '',
        role: '',
        message: '',
      });
      setSubmitStatus('idle');
      setIsModalOpen(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-white text-[#0a3d3d]">

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-b border-[#0a3d3d]/10 z-50">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="flex items-center justify-between h-16">
            <div className="mono text-sm font-medium tracking-tight">
              <Image
                src='/images/logo.png'
                alt='logo'
                height={100}
                width={100}
                className='w-full h-full object-cover bg-[#0a3d3d] py-2 px-6'
              />
            </div>
            <div className="hidden md:flex items-center gap-8 text-sm">
              <a href="#solution" className="hover:opacity-60 transition-opacity">Solution</a>
              <a href="#how-it-works" className="hover:opacity-60 transition-opacity">How It Works</a>
              <a href="#difference" className="hover:opacity-60 transition-opacity">Why Different</a>
              <a href="#story" className="hover:opacity-60 transition-opacity">Our Story</a>
              <a href="#access" className="bg-[#0a3d3d] text-white px-6 py-2 hover:bg-[#0a3d3d]/90 transition-colors">
                Get Started
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="pt-32 pb-24 md:pt-40 md:pb-32 px-6 md:px-12">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid md:grid-cols-12 gap-12 items-center">
            <div className="md:col-span-7">
              <div className={`mono text-xs uppercase tracking-wider mb-6 ${mounted ? 'fade-in delay-200' : ''}`}>
                Nigeria's First Human-AI Agricultural Extension Officer
              </div>
              <h1 className={`text-5xl md:text-7xl font-light leading-[1.1] mb-8 ${mounted ? 'slide-up delay-300' : ''}`}>
                One simple chat.<br />
                Lifelong support<br />
                for farmers.
              </h1>
              <p className={`text-lg md:text-xl leading-relaxed mb-10 max-w-[600px] font-light ${mounted ? 'slide-up delay-400' : ''}`}>
                FarmBrain combines artificial intelligence with real human agricultural experts to deliver practical, localized, and climate-smart farming advice through a simple chatbot.
              </p>
              <div className={`flex flex-col sm:flex-row gap-4 ${mounted ? 'slide-up delay-500' : ''}`}>
                <a href="#access" className="bg-[#0a3d3d] text-white px-8 py-4 text-center hover:bg-[#0a3d3d]/90 transition-colors">
                  Start Chatting Now
                </a>
                <a href="#how-it-works" className="border border-[#0a3d3d] px-8 py-4 text-center hover:bg-[#0a3d3d]/5 transition-colors">
                  Learn How It Works
                </a>
              </div>
            </div>
            <div className="md:col-span-5">
              <div className={`aspect-square flex items-center justify-center overflow-hidden bg-[#0a3d3d]/5 border border-[#0a3d3d]/10 ${mounted ? 'fade-in delay-600' : ''}`}>
                {/* Replace this div with your actual image */}
                <Image 
                  src="/images/hero.jpg" 
                  alt="Farmer using FarmBrain on mobile phone"
                  className="w-full h-full object-cover"
                  width={500}
                  height={500}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-[#0a3d3d] text-white py-12 px-6 md:px-12">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <div className="text-3xl md:text-4xl font-light mb-2">5,000–10,000</div>
              <div className="text-sm mono opacity-80">Farmers per extension officer</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-light mb-2">24/7</div>
              <div className="text-sm mono opacity-80">Instant access</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-light mb-2">Text + Voice</div>
              <div className="text-sm mono opacity-80">Multiple input methods</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-light mb-2">Local Languages</div>
              <div className="text-sm mono opacity-80">Indigenous language support</div>
            </div>
          </div>
        </div>
      </section>

      {/* SDG Section */}
      <section className="py-24 md:py-32 px-6 md:px-12 bg-white">
        <div className="max-w-[1400px] mx-auto">
          <div className="text-center mb-16">
            <div className="mono text-xs uppercase tracking-wider mb-4">Our Impact</div>
            <h2 className="text-4xl md:text-5xl font-light mb-6">Aligned with UN Sustainable Development Goals</h2>
            <p className="text-lg font-light max-w-[700px] mx-auto">
              FarmBrain contributes directly to global sustainability targets by supporting agricultural communities and climate action.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8 mb-16">
            {/* SDG 1: No Poverty */}
            <div className="text-center">
              <div className="aspect-square mb-4 flex items-center justify-center border border-[#0a3d3d]/10 bg-[#0a3d3d]/5">
                <Image 
                  src="/images/images.png" 
                  alt="sdg 1"
                  className="w-full h-full object-cover"
                  width={500}
                  height={500}
                />
              </div>
              <div className="mono text-xs uppercase mb-2">SDG 1</div>
              <div className="font-light">No Poverty</div>
            </div>

            {/* SDG 2: Zero Hunger */}
            <div className="text-center">
              <div className="aspect-square mb-4 flex items-center justify-center border border-[#0a3d3d]/10 bg-[#0a3d3d]/5">
                <Image 
                  src="/images/images1.png" 
                  alt="sdg 2"
                  className="w-full h-full object-cover"
                  width={500}
                  height={500}
                />
              </div>
              <div className="mono text-xs uppercase mb-2">SDG 2</div>
              <div className="font-light">Zero Hunger</div>
            </div>

            {/* SDG 8: Decent Work and Economic Growth */}
            <div className="text-center">
              <div className="aspect-square mb-4 flex items-center justify-center border border-[#0a3d3d]/10 bg-[#0a3d3d]/5">
                <Image 
                  src="/images/images2.png" 
                  alt="sdg 8"
                  className="w-full h-full object-cover"
                  width={500}
                  height={500}
                />
              </div>
              <div className="mono text-xs uppercase mb-2">SDG 8</div>
              <div className="font-light">Decent Work & Economic Growth</div>
            </div>

            {/* SDG 13: Climate Action */}
            <div className="text-center">
              <div className="aspect-square mb-4 flex items-center justify-center border border-[#0a3d3d]/10 bg-[#0a3d3d]/5">
                <Image 
                  src="/images/images3.png" 
                  alt="sdg 13"
                  className="w-full h-full object-cover"
                  width={500}
                  height={500}
                />
              </div>
              <div className="mono text-xs uppercase mb-2">SDG 13</div>
              <div className="font-light">Climate Action</div>
            </div>
          </div>

          <div className="bg-[#0a3d3d]/5 p-8 md:p-12 border-l-4 border-[#0a3d3d]">
            <p className="text-xl font-light leading-relaxed">
              By empowering farmers with timely agricultural advice, FarmBrain helps reduce poverty, combat hunger, create economic opportunities, and build climate-resilient food systems across Africa.
            </p>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section id="problem" className="py-24 md:py-32 px-6 md:px-12 bg-[#0a3d3d]/5">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid md:grid-cols-12 gap-12">
            <div className="md:col-span-4">
              <h2 className="text-4xl md:text-5xl font-light mb-6">The Problem We're Solving</h2>
            </div>
            <div className="md:col-span-8">
              <div className="space-y-8">
                <div className="border-l-2 border-[#0a3d3d] pl-6">
                  <p className="text-xl font-light leading-relaxed">
                    In Nigeria and across Africa, one extension officer serves 5,000 to 10,000 farmers. Veterinary support is often unavailable or unaffordable in rural areas. Farmers receive advice too late, or not at all.
                  </p>
                </div>
                <div className="grid sm:grid-cols-2 gap-6 mt-12">
                  <div className="bg-white p-6 border border-[#0a3d3d]/10">
                    <div className="mono text-xs uppercase mb-3">Challenge 01</div>
                    <div className="font-light">Limited Extension Officers</div>
                  </div>
                  <div className="bg-white p-6 border border-[#0a3d3d]/10">
                    <div className="mono text-xs uppercase mb-3">Challenge 02</div>
                    <div className="font-light">Unavailable Veterinary Support</div>
                  </div>
                  <div className="bg-white p-6 border border-[#0a3d3d]/10">
                    <div className="mono text-xs uppercase mb-3">Challenge 03</div>
                    <div className="font-light">Climate & Pest Losses</div>
                  </div>
                  <div className="bg-white p-6 border border-[#0a3d3d]/10">
                    <div className="mono text-xs uppercase mb-3">Challenge 04</div>
                    <div className="font-light">Language Barriers</div>
                  </div>
                </div>
                <div className="text-2xl font-light pt-8 border-t border-[#0a3d3d]/20">
                  The result? Farmers make critical decisions blindly across crops and livestock.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section id="solution" className="py-24 md:py-32 px-6 md:px-12">
        <div className="max-w-[1400px] mx-auto">
          <div className="mb-16">
            <h2 className="text-4xl md:text-6xl font-light mb-6">Our Solution</h2>
            <p className="text-xl md:text-2xl font-light max-w-[800px] leading-relaxed">
              FarmBrain is a virtual human-AI extension officer that lives where farmers already are—on chat platforms.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-[#0a3d3d] text-white p-8">
              <div className="mono text-xs uppercase mb-4">Feature</div>
              <h3 className="text-2xl font-light mb-4">Text, Voice & Image</h3>
              <p className="font-light opacity-90">Communicate naturally through multiple channels that fit farmer needs.</p>
            </div>
            <div className="bg-[#0a3d3d] text-white p-8">
              <div className="mono text-xs uppercase mb-4">Feature</div>
              <h3 className="text-2xl font-light mb-4">Local Languages</h3>
              <p className="font-light opacity-90">Understanding and translation in indigenous languages.</p>
            </div>
            <div className="bg-[#0a3d3d] text-white p-8">
              <div className="mono text-xs uppercase mb-4">Feature</div>
              <h3 className="text-2xl font-light mb-4">AI-Powered Diagnostics</h3>
              <p className="font-light opacity-90">Instant analysis and recommendations based on agricultural knowledge.</p>
            </div>
            <div className="bg-[#0a3d3d] text-white p-8">
              <div className="mono text-xs uppercase mb-4">Feature</div>
              <h3 className="text-2xl font-light mb-4">Human Expert Access</h3>
              <p className="font-light opacity-90">Direct connection to trained extension officers and veterinarians.</p>
            </div>
            <div className="bg-[#0a3d3d] text-white p-8 md:col-span-2">
              <div className="mono text-xs uppercase mb-4">Core Principle</div>
              <h3 className="text-2xl font-light mb-4">Complete Support</h3>
              <p className="font-light opacity-90">FarmBrain doesn't just answer questions—it observes, analyzes, advises, and follows up, just like a specialist would on the farm.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Image Gallery Section */}
      <section className="py-24 md:py-32 px-6 md:px-12 bg-[#0a3d3d]/5">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid md:grid-cols-2 gap-8 items-center mb-16">
            <div>
              <div className="mono text-xs uppercase tracking-wider mb-4">FarmBrain in Action</div>
              <h2 className="text-4xl md:text-5xl font-light mb-6">Empowering Farmers Across Nigeria</h2>
              <p className="text-lg font-light leading-relaxed">
                From crop diagnosis to livestock management, FarmBrain is transforming how farmers access agricultural expertise in real-time.
              </p>
            </div>
            <div className="aspect-[4/3] bg-white border border-[#0a3d3d]/10">
                <Image 
                  src="/images/farmers.JPG" 
                  alt="Farmer using FarmBrain on mobile phone"
                  className="w-full h-full object-cover"
                  width={500}
                  height={500}
                />
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="space-y-4">
              <div className="aspect-[3/4] bg-white border border-[#0a3d3d]/10">
                <Image 
                  src="/images/farmers-advice.JPG" 
                  alt="Farmer using FarmBrain on mobile phone"
                  className="w-full h-full object-cover"
                  width={500}
                  height={500}
                />
              </div>
              <div className="font-light text-sm">Real-time crop disease diagnosis via image upload</div>
            </div>
            <div className="space-y-4">
              <div className="aspect-[3/4] bg-white border border-[#0a3d3d]/10">
                <Image 
                  src="/images/extension.JPG" 
                  alt="Farmer using FarmBrain on mobile phone"
                  className="w-full h-full object-cover"
                  width={500}
                  height={500}
                />
              </div>
              <div className="font-light text-sm">Direct connection to agricultural experts when needed</div>
            </div>
            <div className="space-y-4">
              <div className="aspect-[3/4] bg-white border border-[#0a3d3d]/10">
                <Image 
                  src="/images/voice.jpg" 
                  alt="Farmer using FarmBrain on mobile phone"
                  className="w-full h-full object-cover"
                  width={500}
                  height={500}
                />
              </div>
              <div className="font-light text-sm">Voice-first design for easy communication in local languages</div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-24 md:py-32 px-6 md:px-12 bg-[#0a3d3d]/5">
        <div className="max-w-[1400px] mx-auto">
          <h2 className="text-4xl md:text-6xl font-light mb-16">How FarmBrain Works</h2>
          
          <div className="space-y-16">
            <div className="grid md:grid-cols-12 gap-8 items-start">
              <div className="md:col-span-2">
                <div className="text-6xl font-light text-[#0a3d3d]/20">01</div>
              </div>
              <div className="md:col-span-10 border-l-2 border-[#0a3d3d] pl-8">
                <h3 className="text-2xl font-light mb-4">Farmer Starts a Chat</h3>
                <p className="text-lg font-light leading-relaxed">Farmers access FarmBrain via WhatsApp or web chat. No app download required.</p>
              </div>
            </div>

            <div className="grid md:grid-cols-12 gap-8 items-start">
              <div className="md:col-span-2">
                <div className="text-6xl font-light text-[#0a3d3d]/20">02</div>
              </div>
              <div className="md:col-span-10 border-l-2 border-[#0a3d3d] pl-8">
                <h3 className="text-2xl font-light mb-4">Communicate Naturally</h3>
                <p className="text-lg font-light leading-relaxed mb-6">Farmers can type messages, send voice notes in their local language, or upload images of crops, pests, or livestock.</p>
                <div className="flex flex-wrap gap-3">
                  <span className="mono text-xs border border-[#0a3d3d] px-3 py-1">Text</span>
                  <span className="mono text-xs border border-[#0a3d3d] px-3 py-1">Voice</span>
                  <span className="mono text-xs border border-[#0a3d3d] px-3 py-1">Images</span>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-12 gap-8 items-start">
              <div className="md:col-span-2">
                <div className="text-6xl font-light text-[#0a3d3d]/20">03</div>
              </div>
              <div className="md:col-span-10 border-l-2 border-[#0a3d3d] pl-8">
                <h3 className="text-2xl font-light mb-4">AI Expert Analysis</h3>
                <p className="text-lg font-light leading-relaxed">FarmBrain analyzes inputs using agricultural knowledge, image-based disease recognition, climate data, and language translation.</p>
              </div>
            </div>

            <div className="grid md:grid-cols-12 gap-8 items-start">
              <div className="md:col-span-2">
                <div className="text-6xl font-light text-[#0a3d3d]/20">04</div>
              </div>
              <div className="md:col-span-10 border-l-2 border-[#0a3d3d] pl-8">
                <h3 className="text-2xl font-light mb-4">Instant Advisory Response</h3>
                <p className="text-lg font-light leading-relaxed">Farmers receive clear, actionable guidance including treatment options, prevention steps, and next actions.</p>
              </div>
            </div>

            <div className="grid md:grid-cols-12 gap-8 items-start">
              <div className="md:col-span-2">
                <div className="text-6xl font-light text-[#0a3d3d]/20">05</div>
              </div>
              <div className="md:col-span-10 border-l-2 border-[#0a3d3d] pl-8">
                <h3 className="text-2xl font-light mb-4">Human Specialist Escalation</h3>
                <p className="text-lg font-light leading-relaxed">For complex cases, FarmBrain connects farmers to real agricultural or veterinary experts for deeper support.</p>
              </div>
            </div>

            <div className="grid md:grid-cols-12 gap-8 items-start">
              <div className="md:col-span-2">
                <div className="text-6xl font-light text-[#0a3d3d]/20">06</div>
              </div>
              <div className="md:col-span-10 border-l-2 border-[#0a3d3d] pl-8">
                <h3 className="text-2xl font-light mb-4">Continuous Learning</h3>
                <p className="text-lg font-light leading-relaxed">Each interaction improves FarmBrain's intelligence, accuracy, and local relevance over time.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Section */}
      <section id="capabilities" className="py-24 md:py-32 px-6 md:px-12">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid md:grid-cols-12 gap-12">
            <div className="md:col-span-5">
              <h2 className="text-4xl md:text-5xl font-light mb-6">What FarmBrain Can Help With</h2>
              <p className="text-lg font-light leading-relaxed">
                Designed to function just like a well-trained extension officer or specialist on the ground—but accessible anytime, anywhere.
              </p>
            </div>
            <div className="md:col-span-7">
              <div className="grid gap-4">
                <div className="border border-[#0a3d3d]/20 p-5">
                  <div className="font-light">Crop production and planting schedules</div>
                </div>
                <div className="border border-[#0a3d3d]/20 p-5">
                  <div className="font-light">Pest and disease identification (image-based diagnosis)</div>
                </div>
                <div className="border border-[#0a3d3d]/20 p-5">
                  <div className="font-light">Fertilizer, soil health, and nutrient management</div>
                </div>
                <div className="border border-[#0a3d3d]/20 p-5">
                  <div className="font-light">Livestock health, feeding, and veterinary guidance</div>
                </div>
                <div className="border border-[#0a3d3d]/20 p-5">
                  <div className="font-light">Climate and weather alerts</div>
                </div>
                <div className="border border-[#0a3d3d]/20 p-5">
                  <div className="font-light">Digital farm record-keeping</div>
                </div>
                <div className="border border-[#0a3d3d]/20 p-5">
                  <div className="font-light">Market readiness and post-harvest advice</div>
                </div>
                <div className="border border-[#0a3d3d]/20 p-5">
                  <div className="font-light">Farm decision support for both crops and livestock</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Target Market Section */}
      <section className="py-24 md:py-32 px-6 md:px-12 bg-[#0a3d3d] text-white">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-light mb-6">Primary Users</h3>
              <ul className="space-y-3 font-light">
                <li className="flex items-start gap-3">
                  <span className="mono text-xs mt-1">→</span>
                  <span>Smallholder farmers</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mono text-xs mt-1">→</span>
                  <span>Rural and peri-urban farmers</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mono text-xs mt-1">→</span>
                  <span>Livestock producers</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mono text-xs mt-1">→</span>
                  <span>Youth and women farmers</span>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-2xl font-light mb-6">Secondary Users</h3>
              <ul className="space-y-3 font-light">
                <li className="flex items-start gap-3">
                  <span className="mono text-xs mt-1">→</span>
                  <span>Agricultural extension officers</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mono text-xs mt-1">→</span>
                  <span>Agribusinesses and cooperatives</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mono text-xs mt-1">→</span>
                  <span>NGOs and development projects</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mono text-xs mt-1">→</span>
                  <span>Government agricultural programs</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mono text-xs mt-1">→</span>
                  <span>Research and policy institutions</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Why Different Section */}
      <section id="difference" className="py-24 md:py-32 px-6 md:px-12">
        <div className="max-w-[1400px] mx-auto">
          <h2 className="text-4xl md:text-6xl font-light mb-16">Why FarmBrain Is Different</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="border-t-2 border-[#0a3d3d] pt-6">
              <h3 className="text-xl font-light mb-3">Local Language Support</h3>
              <p className="font-light text-[#0a3d3d]/70">Farmers can speak or write in indigenous languages and receive translated, easy-to-understand responses.</p>
            </div>
            <div className="border-t-2 border-[#0a3d3d] pt-6">
              <h3 className="text-xl font-light mb-3">Voice-First Design</h3>
              <p className="font-light text-[#0a3d3d]/70">Farmers can send voice notes instead of typing, removing literacy barriers.</p>
            </div>
            <div className="border-t-2 border-[#0a3d3d] pt-6">
              <h3 className="text-xl font-light mb-3">Image-Based Diagnosis</h3>
              <p className="font-light text-[#0a3d3d]/70">Snap and send photos of crops or livestock for disease identification.</p>
            </div>
            <div className="border-t-2 border-[#0a3d3d] pt-6">
              <h3 className="text-xl font-light mb-3">Crop + Livestock Coverage</h3>
              <p className="font-light text-[#0a3d3d]/70">One tool for both farming and veterinary support—comprehensive guidance.</p>
            </div>
            <div className="border-t-2 border-[#0a3d3d] pt-6">
              <h3 className="text-xl font-light mb-3">Human-AI Collaboration</h3>
              <p className="font-light text-[#0a3d3d]/70">Technology amplifies extension officers, it doesn't replace them.</p>
            </div>
            <div className="border-t-2 border-[#0a3d3d] pt-6">
              <h3 className="text-xl font-light mb-3">No App Required</h3>
              <p className="font-light text-[#0a3d3d]/70">Works on basic smartphones with low data usage—accessible to everyone.</p>
            </div>
          </div>

          <div className="mt-16 bg-[#0a3d3d]/5 p-12 border-l-4 border-[#0a3d3d]">
            <p className="text-2xl font-light leading-relaxed">
              Built for African realities: Designed for low literacy, rural connectivity, and trust.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section id="story" className="py-24 md:py-32 px-6 md:px-12 bg-[#0a3d3d]/5">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid md:grid-cols-12 gap-12">
            <div className="md:col-span-6">
              <h2 className="text-4xl md:text-5xl font-light mb-8">Our Story</h2>
              <p className="text-xl font-light leading-relaxed mb-6">
                FarmBrain was born from a simple but urgent question: What if every farmer could speak to an extension officer anytime they needed—without waiting, traveling, or paying extra?
              </p>
              <p className="text-lg font-light leading-relaxed mb-6">
                Built by young African innovators working in climate-smart agriculture, FarmBrain is a response to years of seeing farmers struggle not because they lack effort—but because they lack access.
              </p>
              <p className="text-2xl font-light border-t-2 border-[#0a3d3d] pt-6 mt-8">
                This is not charity. It is infrastructure.
              </p>
            </div>
            <div className="md:col-span-6 space-y-8">
              <div className="bg-white p-8 border border-[#0a3d3d]/10">
                <div className="mono text-xs uppercase mb-3">Mission</div>
                <p className="font-light">To democratize access to agricultural knowledge by using human-centered AI to support farmers, strengthen extension systems, and build climate-resilient food systems in Nigeria and beyond.</p>
              </div>
              <div className="bg-white p-8 border border-[#0a3d3d]/10">
                <div className="mono text-xs uppercase mb-3">Vision</div>
                <p className="font-light">A future where every farmer—regardless of location, education, or income—has instant access to trusted agricultural advice.</p>
              </div>
              <div className="bg-white p-8 border border-[#0a3d3d]/10">
                <div className="mono text-xs uppercase mb-3">Aim</div>
                <p className="font-light">To scale agricultural extension services through a human-AI chatbot that delivers timely, accurate, and localized advisory support to farmers.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Objectives Section */}
      <section className="py-24 md:py-32 px-6 md:px-12">
        <div className="max-w-[1400px] mx-auto">
          <h2 className="text-4xl md:text-5xl font-light mb-12">Project Objectives</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-[#0a3d3d] text-white p-6">
              <div className="mono text-xs mb-3">01</div>
              <div className="font-light">Increase farmers' access to extension services</div>
            </div>
            <div className="bg-[#0a3d3d] text-white p-6">
              <div className="mono text-xs mb-3">02</div>
              <div className="font-light">Improve decision-making at farm level</div>
            </div>
            <div className="bg-[#0a3d3d] text-white p-6">
              <div className="mono text-xs mb-3">03</div>
              <div className="font-light">Reduce crop and livestock losses</div>
            </div>
            <div className="bg-[#0a3d3d] text-white p-6">
              <div className="mono text-xs mb-3">04</div>
              <div className="font-light">Support climate-smart farming practices</div>
            </div>
            <div className="bg-[#0a3d3d] text-white p-6">
              <div className="mono text-xs mb-3">05</div>
              <div className="font-light">Empower extension officers with digital tools</div>
            </div>
            <div className="bg-[#0a3d3d] text-white p-6">
              <div className="mono text-xs mb-3">06</div>
              <div className="font-light">Strengthen data-driven agricultural planning</div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-24 md:py-32 px-6 md:px-12 bg-[#0a3d3d] text-white">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <div>
              <h2 className="text-4xl md:text-5xl font-light mb-12">The People Behind FarmBrain</h2>
              <p className="text-xl font-light mb-12">FarmBrain is powered by:</p>
              <div className="grid sm:grid-cols-2 gap-6 mb-12">
                <div className="border border-white/20 p-6">
                  <div className="font-light">Agricultural extension experts</div>
                </div>
                <div className="border border-white/20 p-6">
                  <div className="font-light">Climate-smart agriculture specialists</div>
                </div>
                <div className="border border-white/20 p-6">
                  <div className="font-light">AI and data engineers</div>
                </div>
                <div className="border border-white/20 p-6">
                  <div className="font-light">Youth-led innovators passionate about food systems</div>
                </div>
              </div>
              <p className="text-xl font-light border-t border-white/20 pt-8">
                Together, we're building tools that work for real farmers, not just reports.
              </p>
            </div>
            <div className="aspect-square bg-white/10 border border-white/20">
              <Image 
                src="/images/header.png" 
                alt="FarmBrain team working together"
                className="w-full h-full object-cover"
                height={500}
                width={500}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Access Section */}
      <section id="access" className="py-24 md:py-32 px-6 md:px-12">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-4xl md:text-5xl font-light mb-8">Access FarmBrain</h2>
              <p className="text-xl font-light mb-8 leading-relaxed">
                Start chatting with FarmBrain today. No app required. Works on WhatsApp and the web.
              </p>
              <div className="space-y-4">
                <a href="#" className="block bg-[#0a3d3d] text-white px-8 py-4 text-center hover:bg-[#0a3d3d]/90 transition-colors">
                  Chat on WhatsApp
                </a>
                <a href="#" className="block border-2 border-[#0a3d3d] px-8 py-4 text-center hover:bg-[#0a3d3d]/5 transition-colors">
                  Open Web Chat
                </a>
              </div>
            </div>
            <div className="bg-[#0a3d3d]/5 p-8 md:p-12">
              <h3 className="text-2xl font-light mb-6">Partner With Us</h3>
              <p className="font-light mb-6">We collaborate with:</p>
              <ul className="space-y-3 font-light mb-8">
                <li className="flex items-start gap-3">
                  <span className="mono text-xs mt-1">→</span>
                  <span>Government agencies</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mono text-xs mt-1">→</span>
                  <span>NGOs and development partners</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mono text-xs mt-1">→</span>
                  <span>Agribusinesses</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mono text-xs mt-1">→</span>
                  <span>Research institutions</span>
                </li>
              </ul>
              <p className="text-sm font-light mb-4">Interested in piloting, scaling, or integrating FarmBrain?</p>
              <button 
                onClick={() => setIsModalOpen(true)}
                className="inline-block border border-[#0a3d3d] px-6 py-3 hover:bg-[#0a3d3d] hover:text-white transition-colors"
              >
                Get In Touch
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white max-w-2xl w-full max-h-[90vh] overflow-y-auto relative modal-content">
            <div className="sticky top-0 bg-white border-b border-[#0a3d3d]/10 p-6 md:p-8 flex items-center justify-between">
              <div>
                <h2 className="text-3xl md:text-4xl font-light mb-2">Get In Touch</h2>
                <p className="text-sm font-light text-[#0a3d3d]/70">Let's discuss how we can work together</p>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-[#0a3d3d] hover:opacity-60 transition-opacity text-2xl leading-none"
                aria-label="Close modal"
              >
                ×
              </button>
            </div>

            <div className="p-6 md:p-8">
              {submitStatus === 'success' ? (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">✓</div>
                  <h3 className="text-2xl font-light mb-3">Thank you for reaching out!</h3>
                  <p className="font-light text-[#0a3d3d]/70">We'll get back to you as soon as possible.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block mono text-xs uppercase mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full border border-[#0a3d3d]/20 px-4 py-3 focus:outline-none focus:border-[#0a3d3d] transition-colors font-light"
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block mono text-xs uppercase mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full border border-[#0a3d3d]/20 px-4 py-3 focus:outline-none focus:border-[#0a3d3d] transition-colors font-light"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="organization" className="block mono text-xs uppercase mb-2">
                      Organization *
                    </label>
                    <input
                      type="text"
                      id="organization"
                      name="organization"
                      value={formData.organization}
                      onChange={handleInputChange}
                      required
                      className="w-full border border-[#0a3d3d]/20 px-4 py-3 focus:outline-none focus:border-[#0a3d3d] transition-colors font-light"
                      placeholder="Your Organization"
                    />
                  </div>

                  <div>
                    <label htmlFor="role" className="block mono text-xs uppercase mb-2">
                      I'm Interested As *
                    </label>
                    <select
                      id="role"
                      name="role"
                      value={formData.role}
                      onChange={handleInputChange}
                      required
                      className="w-full border border-[#0a3d3d]/20 px-4 py-3 focus:outline-none focus:border-[#0a3d3d] transition-colors font-light bg-white"
                    >
                      <option value="">Select an option</option>
                      <option value="government">Government Agency</option>
                      <option value="ngo">NGO / Development Partner</option>
                      <option value="agribusiness">Agribusiness</option>
                      <option value="research">Research Institution</option>
                      <option value="investor">Investor</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block mono text-xs uppercase mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={5}
                      className="w-full border border-[#0a3d3d]/20 px-4 py-3 focus:outline-none focus:border-[#0a3d3d] transition-colors font-light resize-none"
                      placeholder="Tell us about your interest in partnering with FarmBrain..."
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-4">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="bg-[#0a3d3d] text-white px-8 py-3 hover:bg-[#0a3d3d]/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-light"
                    >
                      {isSubmitting ? 'Sending...' : 'Send Message'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsModalOpen(false)}
                      className="border border-[#0a3d3d]/20 px-8 py-3 hover:bg-[#0a3d3d]/5 transition-colors font-light"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-[#0a3d3d] text-white py-12 px-6 md:px-12">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div>
              <div className="mono text-sm font-medium mb-4">
                <Image
                  src='/images/logo.png'
                  alt='logo'
                  height={100}
                  width={100}
                  className='w-full h-full object-cover bg-[#0a3d3d] py-2 px-6'
                />
              </div>
              <p className="text-sm font-light opacity-80">Smart farming in your pocket. Built by farmers for farmers.</p>
            </div>
            <div>
              <div className="mono text-xs uppercase mb-4">Quick Links</div>
              <div className="space-y-2 text-sm font-light">
                <div><a href="#solution" className="hover:opacity-60 transition-opacity">Solution</a></div>
                <div><a href="#how-it-works" className="hover:opacity-60 transition-opacity">How It Works</a></div>
                <div><a href="#difference" className="hover:opacity-60 transition-opacity">Why Different</a></div>
                <div><a href="#story" className="hover:opacity-60 transition-opacity">Our Story</a></div>
              </div>
            </div>
            <div>
              <div className="mono text-xs uppercase mb-4">Connect</div>
              <div className="space-y-2 text-sm font-light">
                <div>WhatsApp</div>
                <div>Web Chat</div>
                <div>Email</div>
              </div>
            </div>
          </div>
          <div className="border-t border-white/20 pt-8 text-sm font-light opacity-60">
            <div className="flex flex-col sm:flex-row justify-between gap-4">
              <div>© 2026 FarmBrain. All rights reserved.</div>
              <div className="flex gap-6">
                <a href="#" className="hover:opacity-60 transition-opacity">Privacy</a>
                <a href="#" className="hover:opacity-60 transition-opacity">Terms</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}