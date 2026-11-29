import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BRAND_ASSETS, MAISONS } from '../../data/products';
import { useShop } from '../../context/ShopContext';

export const Footer = () => {
  const { showToast } = useShop();
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (!newsletterEmail || !newsletterEmail.includes("@")) {
      showToast("Please enter a valid private client email", "error");
      return;
    }
    setIsSubmitted(true);
    showToast("Privilege dispatch invitation confirmed");
  };

  return (
    <footer className="w-full bg-surface-container-lowest border-t border-primary-container/20 text-on-surface-variant pt-20 pb-12">
      <div className="w-full px-6 lg:px-margin space-y-16">
        {/* Brand Banner & Newsletter */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start pb-12 border-b border-outline-variant/20">
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={BRAND_ASSETS.logo}
                alt="AUREVIA Crest"
                className="h-8 w-auto object-contain opacity-90"
              />
              <span className="font-headline-sm text-headline-sm tracking-[0.18em] uppercase text-on-surface">
                AUREVIA
              </span>
            </div>
            <p className="font-label-sm text-label-sm uppercase tracking-widest text-primary">
              Hydration Beyond Luxury
            </p>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-md">
              Swiss-engineered architectural water vessels sculpted from aerospace titanium, 24k brushed gold, and Murano crystal. An exploration of thermal permanence and bespoke horology aesthetic.
            </p>
          </div>

          <div className="lg:col-span-7 lg:pl-12 space-y-4">
            <span className="font-label-sm text-label-sm uppercase text-primary tracking-widest">
              Private Atelier Gazette
            </span>
            <h4 className="font-headline-sm text-headline-sm text-on-surface">
              Receive Invitations to Numbered Drops &amp; Private Salons
            </h4>
            {isSubmitted ? (
              <div className="p-4 bg-secondary-container/40 border border-secondary-container text-on-secondary-container font-body-sm text-body-sm">
                Your private correspondence preference has been registered with the Geneva Atelier.
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-3 max-w-lg pt-2">
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your private client email"
                  className="flex-1 bg-surface-container-low border border-outline-variant/40 focus:border-primary text-on-surface px-4 py-3 font-body-sm text-body-sm outline-none transition-colors placeholder:text-on-surface-variant/50"
                />
                <button
                  type="submit"
                  className="px-6 py-3 bg-primary text-on-primary font-label-md text-label-md uppercase tracking-wider hover:bg-primary-fixed transition-colors whitespace-nowrap"
                >
                  Join Gazette
                </button>
              </form>
            )}
            <p className="font-label-sm text-[10px] text-on-surface-variant/60 tracking-wider uppercase">
              Discretion guaranteed · Zero promotional clutter · Geneva protocol
            </p>
          </div>
        </div>

        {/* Global Maisons */}
        <div className="space-y-6">
          <span className="font-label-md text-label-md uppercase tracking-widest text-primary">
            Global Flagship Maisons
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {MAISONS.map((m) => (
              <div key={m.city} className="p-5 bg-surface-container-low/50 border border-outline-variant/15 space-y-2">
                <div className="flex items-center justify-between">
                  <h5 className="font-headline-sm text-[16px] text-on-surface font-medium">{m.city}</h5>
                  <span className="font-label-sm text-[10px] uppercase text-primary">{m.country}</span>
                </div>
                <p className="font-body-sm text-[13px] text-on-surface-variant">{m.address}</p>
                <p className="font-label-sm text-[11px] text-primary pt-1">{m.phone}</p>
                <p className="font-label-sm text-[10px] text-on-surface-variant/70">{m.hours}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-8 pt-8 border-t border-outline-variant/20">
          <div className="space-y-3">
            <h6 className="font-label-md text-label-md uppercase tracking-wider text-on-surface">The Archive</h6>
            <ul className="space-y-2 font-body-sm text-body-sm">
              <li><Link to="/shop" className="hover:text-primary transition-colors">The Signature 5</Link></li>
              <li><Link to="/product/royal-noir" className="hover:text-primary transition-colors">The Royal Noir</Link></li>
              <li><Link to="/product/golden-legacy" className="hover:text-primary transition-colors">The Golden Legacy</Link></li>
              <li><Link to="/product/crystal-royale" className="hover:text-primary transition-colors">The Crystal Royale</Link></li>
              <li><Link to="/product/titanium-elite" className="hover:text-primary transition-colors">The Titanium Elite</Link></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h6 className="font-label-md text-label-md uppercase tracking-wider text-on-surface">Bespoke Atelier</h6>
            <ul className="space-y-2 font-body-sm text-body-sm">
              <li><Link to="/engraving" className="hover:text-primary transition-colors">Personalised Engraving</Link></li>
              <li><Link to="/collections" className="hover:text-primary transition-colors">Private Commissions</Link></li>
              <li><Link to="/cart" className="hover:text-primary transition-colors">Luxury Gift Packaging</Link></li>
              <li><Link to="/contact" className="hover:text-primary transition-colors">Corporate Gifting</Link></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h6 className="font-label-md text-label-md uppercase tracking-wider text-on-surface">Maison Concierge</h6>
            <ul className="space-y-2 font-body-sm text-body-sm">
              <li><Link to="/contact" className="hover:text-primary transition-colors">Client Services</Link></li>
              <li><Link to="/orders" className="hover:text-primary transition-colors">Dispatch Tracking</Link></li>
              <li><Link to="/account" className="hover:text-primary transition-colors">Privilège Dossier</Link></li>
              <li><Link to="/wishlist" className="hover:text-primary transition-colors">Curated Wishlist</Link></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h6 className="font-label-md text-label-md uppercase tracking-wider text-on-surface">Maison Heritage</h6>
            <ul className="space-y-2 font-body-sm text-body-sm">
              <li><Link to="/our-story" className="hover:text-primary transition-colors">The Four Disciplines</Link></li>
              <li><Link to="/our-story" className="hover:text-primary transition-colors">Zero-Plastic Mandate</Link></li>
              <li><Link to="/our-story" className="hover:text-primary transition-colors">Geneva Workshop</Link></li>
              <li><Link to="/contact" className="hover:text-primary transition-colors">Press &amp; Inquiries</Link></li>
            </ul>
          </div>
        </div>

        {/* Legal & Demo Notice */}
        <div className="pt-8 border-t border-outline-variant/15 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <div className="space-y-1">
            <p className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant/80">
              © {new Date().getFullYear()} AUREVIA S.A. ALL RIGHTS RESERVED. GENEVA · PARIS · DUBAI · MUMBAI.
            </p>
            <p className="font-label-sm text-[10px] text-primary/80 tracking-widest uppercase">
              [DEMO SHOWCASE: Luxury E-Commerce Frontend Experience. Simulated Checkout &amp; Authentication.]
            </p>
          </div>
          <div className="flex items-center gap-6 font-label-sm text-label-sm uppercase tracking-wider">
            <span className="text-on-surface-variant/60 hover:text-on-surface cursor-pointer">Confidentiality</span>
            <span className="text-on-surface-variant/60 hover:text-on-surface cursor-pointer">Maison Terms</span>
            <span className="text-on-surface-variant/60 hover:text-on-surface cursor-pointer">Geneva Legal</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
