import React from 'react';
import { Link } from 'react-router-dom';
import { BRAND_ASSETS } from '../data/products';

export const AboutPage = () => {
  return (
    <main className="w-full pt-20 bg-surface min-h-screen">
      <div className="flex flex-col w-full">
        {/* Editorial Brand Hero */}
        <section className="relative w-full min-h-[640px] flex items-center overflow-hidden bg-surface-container-lowest">
          <div className="absolute inset-0 bg-gradient-to-r from-surface-container-lowest via-surface-container-lowest/80 to-transparent z-10"></div>
          <div className="absolute right-0 top-0 bottom-0 w-full lg:w-7/12 overflow-hidden">
            <img
              src={BRAND_ASSETS.atelierHero}
              alt="Geneva luxury watchmaking atelier"
              className="w-full h-full object-cover object-center"
            />
          </div>

          <div className="relative z-20 w-full px-6 lg:px-margin py-20">
            <div className="max-w-2xl space-y-6">
              <div className="flex items-center gap-3">
                <span className="font-label-md text-label-md uppercase text-primary tracking-widest">
                  Maison Heritage · Geneva 1988
                </span>
              </div>
              <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface">
                Hydration Beyond <span className="italic text-primary">Luxury.</span>
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                AUREVIA was founded in Geneva with a singular conviction: the liquid essential to life should be housed in vessels that equal the artistry, precision, and longevity of haute horlogerie.
              </p>
            </div>
          </div>
        </section>

        {/* Narrative Section */}
        <section className="w-full px-6 lg:px-margin py-space-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="font-label-md text-label-md uppercase text-primary tracking-widest">
                01 — The Horological Inspiration
              </span>
              <h2 className="font-headline-lg text-headline-lg text-on-surface">
                Architectural Vessels as Collectible Art
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                Conventional hydration vessels are designed for disposable utility—stamped from thin alloys, bound with plastic threads, and replaced within seasons. AUREVIA approaches vessel architecture through the prism of perpetual mechanics.
              </p>
              <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                Every silhouette is calculated to achieve flawless tactile equilibrium. The knurling on our 24-karat gold caps references the winding crowns of vintage grand complications; the acoustics of our closure mimic the vaulted latching of bank vaults.
              </p>
              <div className="pt-2">
                <Link
                  to="/shop"
                  className="inline-block px-8 py-4 bg-primary text-on-primary font-label-md text-label-md uppercase tracking-wider hover:bg-primary-fixed transition-colors"
                >
                  Explore the Archive
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-square overflow-hidden bg-surface-container-low border border-primary-container/25">
                <img
                  src={BRAND_ASSETS.goldCapMacro}
                  alt="Knurled 24k gold cap macro"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute bottom-6 left-6 right-6 p-4 bg-surface-container-lowest/80 backdrop-blur-md border border-primary-container/20">
                  <p className="font-label-sm text-[11px] uppercase text-primary">Tactile Precision</p>
                  <p className="font-body-sm text-body-sm text-on-surface">
                    "Precision is not an aesthetic indulgence; it is the physical expression of respect for permanence."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Four Disciplines Deep Dive */}
        <section className="w-full px-6 lg:px-margin py-space-xl bg-surface-container-lowest border-y border-outline-variant/20">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="font-label-md text-label-md uppercase text-primary tracking-widest">
              02 — Fundamental Materials
            </span>
            <h2 className="font-headline-lg text-headline-lg text-on-surface">
              The Four Disciplines of Permanence
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
            <div className="p-8 bg-surface-container-low border border-outline-variant/15 space-y-4">
              <span className="font-headline-sm text-primary text-[28px]">I</span>
              <h3 className="font-headline-sm text-[20px] text-on-surface">Aerospace Grade 5</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                Titanium alloy Ti-6Al-4V machined to 10-micron tolerances, immune to saline oxidation and acidic degradation.
              </p>
            </div>

            <div className="p-8 bg-surface-container-low border border-outline-variant/15 space-y-4">
              <span className="font-headline-sm text-primary text-[28px]">II</span>
              <h3 className="font-headline-sm text-[20px] text-on-surface">Mouth-Blown Crystal</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                Hand-faceted lead-free crystal annealed in Murano and certified inert to ensure pure mineral clarity.
              </p>
            </div>

            <div className="p-8 bg-surface-container-low border border-outline-variant/15 space-y-4">
              <span className="font-headline-sm text-primary text-[28px]">III</span>
              <h3 className="font-headline-sm text-[20px] text-on-surface">24K Champagne PVD</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                Molecular vacuum plasma deposition that permanently binds pure gold to surgical stainless steel.
              </p>
            </div>

            <div className="p-8 bg-surface-container-low border border-outline-variant/15 space-y-4">
              <span className="font-headline-sm text-primary text-[28px]">IV</span>
              <h3 className="font-headline-sm text-[20px] text-on-surface">Zero-Plastic Mandate</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                Our vessels contain zero synthetic polymers. Liquid touches only surgical steel, inert crystal, or platinum-cured silicone.
              </p>
            </div>
          </div>
        </section>

        {/* Global Ateliers Callout */}
        <section className="w-full px-6 lg:px-margin py-space-xl">
          <div className="bg-surface-container-low border border-primary-container/30 p-10 lg:p-16 space-y-8 text-center max-w-4xl mx-auto">
            <span className="font-label-md text-label-md uppercase text-primary tracking-widest">
              Flagship Presences
            </span>
            <h2 className="font-headline-lg text-headline-lg text-on-surface">
              Experience the Ateliers in Person
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl mx-auto">
              Private viewing salons by appointment only in Geneva (Rue du Rhône), Paris (Place Vendôme), Dubai (DIFC Gate Village), and Mumbai (Jio World Plaza).
            </p>
            <div className="pt-2 flex justify-center gap-4">
              <Link
                to="/contact"
                className="px-8 py-3.5 bg-primary text-on-primary font-label-md text-label-md uppercase tracking-wider hover:bg-primary-fixed transition-colors"
              >
                Schedule Private Salon Appointment
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};
