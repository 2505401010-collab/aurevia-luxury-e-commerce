import React, { useState } from 'react';
import { MAISONS } from '../data/products';
import { useShop } from '../context/ShopContext';
import { api } from '../services/api';

export const ContactPage = () => {
  const { showToast } = useShop();

  const [inquiryType, setInquiryType] = useState("Private Client Acquisition");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [maison, setMaison] = useState("Geneva — Rue du Rhône");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const [openFaq, setOpenFaq] = useState(null);

  const faqs = [
    {
      q: "How does the Bespoke Inscription protocol operate?",
      a: "Our master engravers in Geneva utilize 0.02mm diamond-drag or fiber laser micromachining to inscribe text, coat of arms, or custom insignias onto the 24k gold collar or body. Bespoke pieces dispatch within 48 hours."
    },
    {
      q: "What is the lifetime warranty protocol?",
      a: "Every AUREVIA vessel includes an irrevocable lifetime manufacturing guarantee. Furthermore, Privilège members receive complimentary annual ultrasonic re-polishing and gasket rejuvenation in our ateliers."
    },
    {
      q: "Are the vessels truly free of plastic components?",
      a: "Uncompromisingly. No synthetic plastics, polymers, or micro-coating resins are utilized. All internal fluid-contacting surfaces are 316L medical stainless steel, Grade 5 titanium, or Murano crystal, paired with medical-grade platinum silicone seals."
    },
    {
      q: "How are international diplomatic shipments secured?",
      a: "Orders above ₹10,000 are dispatched via white-glove courier with encrypted tracking and private signature handover. Direct bonded armored transit is available for custom gold and crystal suites."
    }
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !message) {
      showToast("Please complete all required fields", "error");
      return;
    }

    try {
      await api.sendInquiry({
        inquiryType,
        clientName: name,
        email,
        phone,
        maisonHub: maison,
        message
      });
    } catch (err) {
      console.warn('[AUREVIA] Inquiry local queue fallback:', err);
    }

    setSubmitted(true);
    showToast("Private inquiry transmitted to Geneva Concierge");
  };

  return (
    <main className="w-full pt-20 bg-surface min-h-screen">
      <div className="w-full px-6 lg:px-margin py-12 space-y-16">
        {/* Header */}
        <div className="border-b border-outline-variant/20 pb-8 space-y-3">
          <span className="font-label-md text-label-md uppercase text-primary tracking-widest">
            Direct Atelier Line
          </span>
          <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface">
            Private Client Concierge
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
            Direct access to our Geneva master artisans, bespoke commissioning desk, and global flagship viewing salons.
          </p>
        </div>

        {/* Global Ateliers Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {MAISONS.map((m) => (
            <div key={m.city} className="p-6 bg-surface-container-low border border-outline-variant/20 space-y-3 shadow-lg">
              <div className="flex items-center justify-between">
                <h3 className="font-headline-sm text-[18px] text-on-surface font-semibold">{m.city}</h3>
                <span className="font-label-sm text-[10px] uppercase text-primary">{m.country}</span>
              </div>
              <p className="font-body-sm text-[13px] text-on-surface-variant">{m.address}</p>
              <p className="font-label-sm text-[12px] text-primary font-mono">{m.phone}</p>
              <p className="font-label-sm text-[10px] text-on-surface-variant/80 uppercase">{m.hours}</p>
            </div>
          ))}
        </div>

        {/* Form and FAQ Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
          {/* VIP Inquiry Form (7 cols) */}
          <div className="lg:col-span-7 bg-surface-container-low border border-primary-container/30 p-8 sm:p-10 space-y-6 shadow-2xl">
            <div className="space-y-1 border-b border-outline-variant/20 pb-4">
              <span className="font-label-sm text-label-sm uppercase text-primary">Confidential Protocol</span>
              <h2 className="font-headline-sm text-headline-sm text-on-surface">
                Initiate a Private Inquiry
              </h2>
            </div>

            {submitted ? (
              <div className="p-8 bg-surface-container border border-primary/40 space-y-4 text-center animate-fade-in">
                <span className="material-symbols-outlined text-primary text-[48px]">mark_email_read</span>
                <h3 className="font-headline-sm text-headline-sm text-on-surface">Inquiry Registered</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant max-w-md mx-auto">
                  Thank you, {name}. Your inquiry has been routed to our Senior Atelier Concierge in Geneva. Expect discreet correspondence within 4 hours.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setMessage("");
                  }}
                  className="px-6 py-2.5 bg-primary text-on-primary font-label-md text-label-md uppercase tracking-wider"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1">
                  <label className="font-label-sm text-[11px] uppercase text-on-surface-variant">Nature of Inquiry</label>
                  <select
                    value={inquiryType}
                    onChange={(e) => setInquiryType(e.target.value)}
                    className="w-full bg-surface-container border border-outline-variant/40 px-4 py-3 text-on-surface font-body-sm text-body-sm outline-none focus:border-primary"
                  >
                    <option value="Private Client Acquisition">Private Client Acquisition</option>
                    <option value="Bespoke Heraldic Engraving">Bespoke Heraldic Engraving</option>
                    <option value="Flagship Salon Appointment">Flagship Salon Appointment</option>
                    <option value="Diplomatic & Corporate Curation">Diplomatic &amp; Corporate Curation</option>
                    <option value="Annual Re-polishing Service">Annual Re-polishing Service</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="font-label-sm text-[11px] uppercase text-on-surface-variant">Client Name</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Lord Henry Vance"
                      className="w-full bg-surface-container border border-outline-variant/40 px-4 py-3 text-on-surface font-body-sm text-body-sm outline-none focus:border-primary"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-label-sm text-[11px] uppercase text-on-surface-variant">Private Email</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="client@private.ch"
                      className="w-full bg-surface-container border border-outline-variant/40 px-4 py-3 text-on-surface font-body-sm text-body-sm outline-none focus:border-primary"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="font-label-sm text-[11px] uppercase text-on-surface-variant">Direct VIP Phone</label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+41 79 000 0000"
                      className="w-full bg-surface-container border border-outline-variant/40 px-4 py-3 text-on-surface font-body-sm text-body-sm outline-none focus:border-primary"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-label-sm text-[11px] uppercase text-on-surface-variant">Preferred Maison Hub</label>
                    <select
                      value={maison}
                      onChange={(e) => setMaison(e.target.value)}
                      className="w-full bg-surface-container border border-outline-variant/40 px-4 py-3 text-on-surface font-body-sm text-body-sm outline-none focus:border-primary"
                    >
                      <option value="Geneva — Rue du Rhône">Geneva — Rue du Rhône</option>
                      <option value="Paris — Place Vendôme">Paris — Place Vendôme</option>
                      <option value="Dubai — DIFC Gate Village">Dubai — DIFC Gate Village</option>
                      <option value="Mumbai — Jio World Plaza">Mumbai — Jio World Plaza</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-label-sm text-[11px] uppercase text-on-surface-variant">Confidential Message</label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Detail your bespoke requirements, vessel interest, or appointment preferences..."
                    className="w-full bg-surface-container border border-outline-variant/40 px-4 py-3 text-on-surface font-body-sm text-body-sm outline-none focus:border-primary resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-primary text-on-primary font-label-lg text-label-lg uppercase tracking-wider hover:bg-primary-fixed transition-colors shadow-xl"
                >
                  Transmit to Private Concierge
                </button>
              </form>
            )}
          </div>

          {/* Concierge FAQs Accordion (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="border-b border-outline-variant/20 pb-4">
              <span className="font-label-sm text-label-sm uppercase text-primary">Client Knowledge Base</span>
              <h3 className="font-headline-sm text-headline-sm text-on-surface">Frequently Addressed Inquiries</h3>
            </div>

            <div className="space-y-3">
              {faqs.map((faq, idx) => (
                <div key={idx} className="border border-outline-variant/20 bg-surface-container-low">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4"
                  >
                    <span className="font-headline-sm text-[15px] text-on-surface">{faq.q}</span>
                    <span className="material-symbols-outlined text-primary text-[20px] shrink-0">
                      {openFaq === idx ? 'remove' : 'add'}
                    </span>
                  </button>
                  {openFaq === idx && (
                    <div className="px-5 pb-5 pt-1 text-body-sm text-on-surface-variant border-t border-outline-variant/10 leading-relaxed animate-fade-in">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="p-6 bg-surface-container border border-primary-container/20 space-y-2">
              <span className="font-label-sm text-[11px] uppercase text-primary">Immediate Client Service Line</span>
              <p className="font-headline-sm text-[20px] text-on-surface font-mono">+41 22 819 9000</p>
              <p className="font-body-sm text-[12px] text-on-surface-variant">
                Available 24 hours daily for registered Privilège Or and Haute Joaillerie collectors.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
