import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { IconResolver } from './IconResolver';

export const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'home',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      setSubmitStatus('error');
      return;
    }

    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
    }, 1500);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      service: 'home',
      message: ''
    });
    setSubmitStatus('idle');
  };

  return (
    <section id="contact" className="relative py-20 bg-[#1B3022] text-[#F2EEE9] border-b border-beige-dark overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column Block - spans 5 columns */}
          <div className="lg:col-span-5 space-y-8 lg:sticky lg:top-24">
            <div className="space-y-4">
              <span className="text-[10px] font-sans font-semibold uppercase tracking-[0.25em] text-[#5A6E5F] italic">
                Let's Partner
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-light tracking-tight text-[#FAF6F0] leading-tight">
                Let's Create <br />
                <span className="italic block text-[#5A6E5F]">Something Beautiful</span>
                Together
              </h2>
              <p className="text-xs font-sans font-light leading-relaxed text-luxury-beige/70 max-w-sm">
                Share your architectural coordinates or home ideas and let's design walls that inspire.
              </p>
            </div>

            {/* Bullets feature list - sharp squares */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-white/10">
              {[
                { tag: 'free', title: 'Free Consultation', icon: 'messagesquare' },
                { tag: 'custom', title: 'Custom Design', icon: 'pencilline' },
                { tag: 'delivery', title: 'On-Time Delivery', icon: 'truck' },
                { tag: 'quality', title: 'Premium Quality', icon: 'shieldcheck' }
              ].map((item) => (
                <div key={item.tag} className="flex items-center space-x-3 group">
                  <div className="flex items-center justify-center w-8 h-8 border border-white/10 text-[#5A6E5F] bg-white/5">
                    <IconResolver name={item.icon} size={13} />
                  </div>
                  <span className="text-[11px] font-sans text-luxury-beige uppercase tracking-wider font-semibold">
                    {item.title}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Consultation Form Block - spans 7 columns */}
          <div className="lg:col-span-7 bg-white/5 rounded-none p-6 sm:p-10 border border-white/10 relative">
            <AnimatePresence mode="wait">
              {submitStatus === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="text-center py-8 space-y-6"
                >
                  <div className="inline-flex items-center justify-center w-12 h-12 border border-emerald-500/30 text-emerald-400 bg-emerald-500/10">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="text-xl font-serif text-white italic">Consultation Requested!</h3>
                    <p className="text-xs font-sans font-light text-luxury-beige/80 max-w-md mx-auto leading-relaxed">
                      Thank you, <span className="font-bold text-white">{formData.name}</span>! Your request has been successfully catalogued. One of our specialist luxury interior designers will reach out at <span className="text-white font-sans font-medium underline">{formData.email}</span> within 24 hours.
                    </p>
                  </div>

                  <button
                    onClick={handleReset}
                    className="mt-4 px-6 py-2.5 border border-white/20 text-[10px] font-sans uppercase tracking-widest hover:bg-white/10 transition-colors rounded-none"
                  >
                    Request Another Service
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="contact-form"
                  onSubmit={handleSubmit}
                  className="space-y-5 flex flex-col text-left"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Name */}
                    <div className="flex flex-col space-y-1.5">
                      <label htmlFor="name" className="text-[9px] font-sans font-bold uppercase tracking-widest text-[#5A6E5F]">
                        Your Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="John Doe"
                        className="w-full px-4 py-3 rounded-none border border-white/10 bg-[#FAF6F0]/5 text-[#FAF6F0] text-xs focus:ring-[1px] focus:ring-[#5A6E5F] focus:border-[#5A6E5F] outline-none transition-all placeholder:text-white/20"
                      />
                    </div>

                    {/* Email */}
                    <div className="flex flex-col space-y-1.5">
                      <label htmlFor="email" className="text-[9px] font-sans font-bold uppercase tracking-widest text-[#5A6E5F]">
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="john@example.com"
                        className="w-full px-4 py-3 rounded-none border border-white/10 bg-[#FAF6F0]/5 text-[#FAF6F0] text-xs focus:ring-[1px] focus:ring-[#5A6E5F] focus:border-[#5A6E5F] outline-none transition-all placeholder:text-white/20"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Phone */}
                    <div className="flex flex-col space-y-1.5">
                      <label htmlFor="phone" className="text-[9px] font-sans font-bold uppercase tracking-widest text-[#5A6E5F]">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+91 98765 43210"
                        className="w-full px-4 py-3 rounded-none border border-white/10 bg-[#FAF6F0]/5 text-[#FAF6F0] text-xs focus:ring-[1px] focus:ring-[#5A6E5F] focus:border-[#5A6E5F] outline-none transition-all placeholder:text-white/20"
                      />
                    </div>

                    {/* Dropdown service choice */}
                    <div className="flex flex-col space-y-1.5">
                      <label htmlFor="service" className="text-[9px] font-sans font-bold uppercase tracking-widest text-[#5A6E5F]">
                        Select Service
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-none border border-white/10 bg-[#1B3022] text-[#FAF6F0] text-xs focus:ring-[1px] focus:ring-[1px] focus:ring-[#5A6E5F] focus:border-[#5A6E5F] outline-none transition-all cursor-pointer"
                      >
                        <option value="home">Home Interiors</option>
                        <option value="hotel">Hotels & Hospitality</option>
                        <option value="commercial">Commercial Spaces</option>
                        <option value="consult">Custom consultation</option>
                      </select>
                    </div>
                  </div>

                  {/* Message details */}
                  <div className="flex flex-col space-y-1.5">
                    <label htmlFor="message" className="text-[9px] font-sans font-bold uppercase tracking-widest text-[#5A6E5F]">
                      Your Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Tell us about your space and preferred walls..."
                      className="w-full px-4 py-3 rounded-none border border-white/10 bg-[#FAF6F0]/5 text-[#FAF6F0] text-xs focus:ring-[1px] focus:ring-[#5A6E5F] focus:border-[#5A6E5F] outline-none transition-all placeholder:text-white/20 resize-none"
                    />
                  </div>

                  {submitStatus === 'error' && (
                    <div className="text-xs text-rose-400 font-medium font-sans">
                      Please satisfy all required fields (Name & Email address).
                    </div>
                  )}

                  {/* Submit button inside rich container */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full flex items-center justify-center space-x-2 py-4 bg-[#F2EEE9] text-[#1B3022] hover:bg-[#5A6E5F] hover:text-white disabled:opacity-50 text-xs font-sans uppercase tracking-[0.25em] font-semibold transition-all duration-300 rounded-none cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-[#1B3022]" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          <span>Assembling blueprint...</span>
                        </>
                      ) : (
                        <>
                          <span>Book Consultation</span>
                          <IconResolver name="arrowright" size={12} />
                        </>
                      )}
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
};
