import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PRODUCTS, BRAND_ASSETS } from '../data/products';
import { useShop } from '../context/ShopContext';

export const HomePage = () => {
  const { addToCart, toggleWishlist, isInWishlist, formatPrice } = useShop();
  const navigate = useNavigate();

  const featuredVessel = PRODUCTS[0]; // The Royal Noir

  return (
    <main className="w-full pt-20 bg-surface">
      <div className="flex flex-col w-full">
        {/* Full-Bleed Dark Editorial Hero */}
        <section className="relative w-full -mt-20 min-h-[840px] flex items-center overflow-hidden bg-surface-container-lowest">
          <div className="absolute inset-0 bg-gradient-to-r from-surface-container-lowest via-surface-container-lowest/85 to-transparent z-10"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-surface-container-lowest/60 z-10"></div>

          <div className="absolute right-0 top-0 bottom-0 w-full lg:w-7/12 overflow-hidden">
            <img
              alt="The Royal Noir by AUREVIA"
              className="w-full h-full object-cover object-center scale-105 opacity-90 transition-transform duration-1000 hover:scale-100"
              src={featuredVessel.image}
            />
          </div>

          <div className="relative z-20 w-full px-6 lg:px-margin pt-28 pb-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-end">
              <div className="lg:col-span-7 space-y-8">
                <div className="flex items-center gap-4">
                  <span className="px-3 py-1 bg-secondary-container text-on-secondary-container font-label-md text-label-md uppercase tracking-wider">
                    Edition No. 01
                  </span>
                  <span className="font-label-md text-label-md uppercase text-primary tracking-widest">
                    Geneva · Paris · Mumbai
                  </span>
                </div>

                <h1 className="font-display-lg text-display-lg text-on-surface tracking-tight">
                  Hydration <span className="italic text-primary">Beyond</span> Luxury.
                </h1>

                <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl">
                  Architectural vessels forged from aerospace titanium, hand-blown crystal, and 24-karat brushed champagne gold. Engineered for thermal permanence, conceived as collectible art.
                </p>

                <div className="flex flex-wrap items-center gap-6 pt-2">
                  <a
                    href="#collection"
                    className="inline-flex items-center gap-3 px-8 py-4 bg-primary text-on-primary font-label-lg text-label-lg uppercase hover:bg-primary-fixed transition-all duration-300 shadow-xl"
                  >
                    <span>Explore the Collection</span>
                    <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                  </a>

                  <Link
                    to="/engraving"
                    className="inline-flex items-center gap-3 px-8 py-4 bg-surface-container/80 backdrop-blur-md text-on-surface font-label-lg text-label-lg uppercase hover:bg-surface-container-high transition-all duration-300 border border-primary-container/30"
                  >
                    <span>Bespoke Atelier</span>
                  </Link>
                </div>
              </div>

              {/* Floating Hero Quick-Card */}
              <div className="hidden lg:flex lg:col-span-5 justify-end">
                <div className="bg-surface-container-low/85 backdrop-blur-xl p-6 shadow-2xl max-w-xs space-y-3 border border-primary-container/30">
                  <div className="flex items-center justify-between">
                    <span className="font-label-sm text-label-sm uppercase text-primary tracking-wider">
                      Featured Vessel
                    </span>
                    <span className="font-label-sm text-label-sm text-on-surface-variant">01 / 05</span>
                  </div>
                  <p className="font-headline-sm text-headline-sm text-on-surface">{featuredVessel.name}</p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    {featuredVessel.description.substring(0, 85)}...
                  </p>
                  <div className="pt-2 flex items-center justify-between border-t border-outline-variant/20">
                    <span className="font-title-md text-title-md text-primary">
                      {formatPrice(featuredVessel.price)}
                    </span>
                    <button
                      type="button"
                      onClick={() => navigate(`/product/${featuredVessel.id}`)}
                      className="font-label-md text-label-md uppercase text-on-surface hover:text-primary transition-colors flex items-center gap-1"
                    >
                      Acquire →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Signature 5-Piece Collection Showcase */}
        <section className="w-full px-6 lg:px-margin py-space-xl space-y-16" id="collection">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-end">
            <div className="lg:col-span-7 space-y-4">
              <span className="font-label-md text-label-md uppercase text-primary tracking-widest">
                01 — The Signature Archive
              </span>
              <h2 className="font-headline-lg text-headline-lg text-on-surface">
                Five Vessels of Permanence
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="font-body-md text-body-md text-on-surface-variant">
                Each AUREVIA vessel is individually numbered, pressure-tested in Geneva, and finished by hand. Select your silhouette to acquire or personalise.
              </p>
            </div>
          </div>

          {/* Asymmetric 12-Column Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-gutter">
            {/* 1. The Royal Noir (Spans 6 cols) */}
            <article className="lg:col-span-6 group bg-surface-container-low hover:bg-surface-container transition-all duration-500 shadow-md hover:shadow-2xl flex flex-col justify-between overflow-hidden border border-outline-variant/10 hover:border-primary-container/40">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-container-lowest">
                <img
                  alt={PRODUCTS[0].name}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 cursor-pointer"
                  src={PRODUCTS[0].image}
                  onClick={() => navigate(`/product/${PRODUCTS[0].id}`)}
                />
                <div className="absolute top-5 left-5">
                  <span className="px-3 py-1 bg-secondary-container text-on-secondary-container font-label-sm text-label-sm uppercase">
                    {PRODUCTS[0].tag}
                  </span>
                </div>
                <button
                  aria-label="Toggle Wishlist"
                  className="absolute top-5 right-5 w-10 h-10 bg-surface-container-lowest/80 backdrop-blur-md flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors"
                  onClick={() => toggleWishlist(PRODUCTS[0].id)}
                  type="button"
                >
                  <span className={`material-symbols-outlined text-[20px] ${isInWishlist(PRODUCTS[0].id) ? 'text-primary' : ''}`}>
                    favorite
                  </span>
                </button>
              </div>
              <div className="p-8 space-y-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1 min-w-0">
                    <span className="font-label-sm text-label-sm uppercase text-primary">
                      {PRODUCTS[0].subtitle}
                    </span>
                    <h3
                      className="font-headline-md text-headline-md text-on-surface truncate cursor-pointer hover:text-primary transition-colors"
                      onClick={() => navigate(`/product/${PRODUCTS[0].id}`)}
                    >
                      {PRODUCTS[0].name}
                    </h3>
                  </div>
                  <span className="font-title-lg text-title-lg text-primary whitespace-nowrap">
                    {formatPrice(PRODUCTS[0].price)}
                  </span>
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant line-clamp-2">
                  {PRODUCTS[0].description}
                </p>
                <div className="flex items-center justify-between pt-2 border-t border-outline-variant/15">
                  <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">
                    {PRODUCTS[0].capacity} · 36H Cold
                  </span>
                  <div className="flex items-center gap-3">
                    <button
                      className="px-6 py-3 bg-primary text-on-primary font-label-md text-label-md uppercase hover:bg-primary-fixed transition-colors"
                      onClick={() => addToCart(PRODUCTS[0])}
                      type="button"
                    >
                      Quick Add
                    </button>
                    <Link
                      to={`/product/${PRODUCTS[0].id}`}
                      className="px-4 py-3 border border-outline-variant/40 hover:border-primary text-on-surface font-label-md text-label-md uppercase transition-colors"
                    >
                      Details
                    </Link>
                  </div>
                </div>
              </div>
            </article>

            {/* 2. The Golden Legacy (Spans 6 cols) */}
            <article className="lg:col-span-6 group bg-surface-container-low hover:bg-surface-container transition-all duration-500 shadow-md hover:shadow-2xl flex flex-col justify-between overflow-hidden border border-outline-variant/10 hover:border-primary-container/40">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-container-lowest">
                <img
                  alt={PRODUCTS[1].name}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 cursor-pointer"
                  src={PRODUCTS[1].image}
                  onClick={() => navigate(`/product/${PRODUCTS[1].id}`)}
                />
                <div className="absolute top-5 left-5">
                  <span className="px-3 py-1 bg-secondary-container text-on-secondary-container font-label-sm text-label-sm uppercase">
                    {PRODUCTS[1].tag}
                  </span>
                </div>
                <button
                  aria-label="Toggle Wishlist"
                  className="absolute top-5 right-5 w-10 h-10 bg-surface-container-lowest/80 backdrop-blur-md flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors"
                  onClick={() => toggleWishlist(PRODUCTS[1].id)}
                  type="button"
                >
                  <span className={`material-symbols-outlined text-[20px] ${isInWishlist(PRODUCTS[1].id) ? 'text-primary' : ''}`}>
                    favorite
                  </span>
                </button>
              </div>
              <div className="p-8 space-y-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1 min-w-0">
                    <span className="font-label-sm text-label-sm uppercase text-primary">
                      {PRODUCTS[1].subtitle}
                    </span>
                    <h3
                      className="font-headline-md text-headline-md text-on-surface truncate cursor-pointer hover:text-primary transition-colors"
                      onClick={() => navigate(`/product/${PRODUCTS[1].id}`)}
                    >
                      {PRODUCTS[1].name}
                    </h3>
                  </div>
                  <span className="font-title-lg text-title-lg text-primary whitespace-nowrap">
                    {formatPrice(PRODUCTS[1].price)}
                  </span>
                </div>
                <p className="font-body-md text-body-md text-on-surface-variant line-clamp-2">
                  {PRODUCTS[1].description}
                </p>
                <div className="flex items-center justify-between pt-2 border-t border-outline-variant/15">
                  <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">
                    {PRODUCTS[1].capacity} · 36H Cold
                  </span>
                  <div className="flex items-center gap-3">
                    <button
                      className="px-6 py-3 bg-primary text-on-primary font-label-md text-label-md uppercase hover:bg-primary-fixed transition-colors"
                      onClick={() => addToCart(PRODUCTS[1])}
                      type="button"
                    >
                      Quick Add
                    </button>
                    <Link
                      to={`/product/${PRODUCTS[1].id}`}
                      className="px-4 py-3 border border-outline-variant/40 hover:border-primary text-on-surface font-label-md text-label-md uppercase transition-colors"
                    >
                      Details
                    </Link>
                  </div>
                </div>
              </div>
            </article>

            {/* 3. The Crystal Royale (Spans 4 cols) */}
            <article className="lg:col-span-4 group bg-surface-container-low hover:bg-surface-container transition-all duration-500 shadow-md hover:shadow-2xl flex flex-col justify-between overflow-hidden border border-outline-variant/10 hover:border-primary-container/40">
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-surface-container-lowest">
                <img
                  alt={PRODUCTS[2].name}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 cursor-pointer"
                  src={PRODUCTS[2].image}
                  onClick={() => navigate(`/product/${PRODUCTS[2].id}`)}
                />
                <div className="absolute top-5 left-5">
                  <span className="px-3 py-1 bg-secondary-container text-on-secondary-container font-label-sm text-label-sm uppercase">
                    {PRODUCTS[2].tag}
                  </span>
                </div>
                <button
                  aria-label="Toggle Wishlist"
                  className="absolute top-5 right-5 w-10 h-10 bg-surface-container-lowest/80 backdrop-blur-md flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors"
                  onClick={() => toggleWishlist(PRODUCTS[2].id)}
                  type="button"
                >
                  <span className={`material-symbols-outlined text-[20px] ${isInWishlist(PRODUCTS[2].id) ? 'text-primary' : ''}`}>
                    favorite
                  </span>
                </button>
              </div>
              <div className="p-6 space-y-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1 min-w-0">
                    <span className="font-label-sm text-label-sm uppercase text-primary">
                      {PRODUCTS[2].subtitle}
                    </span>
                    <h3
                      className="font-headline-sm text-headline-sm text-on-surface truncate cursor-pointer hover:text-primary transition-colors"
                      onClick={() => navigate(`/product/${PRODUCTS[2].id}`)}
                    >
                      {PRODUCTS[2].name}
                    </h3>
                  </div>
                  <span className="font-title-md text-title-md text-primary whitespace-nowrap">
                    {formatPrice(PRODUCTS[2].price)}
                  </span>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2">
                  {PRODUCTS[2].description}
                </p>
                <div className="flex items-center justify-between pt-2 border-t border-outline-variant/15">
                  <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">
                    {PRODUCTS[2].capacity} · Lead-Free
                  </span>
                  <button
                    className="px-5 py-2.5 bg-primary text-on-primary font-label-md text-label-md uppercase hover:bg-primary-fixed transition-colors"
                    onClick={() => addToCart(PRODUCTS[2])}
                    type="button"
                  >
                    Quick Add
                  </button>
                </div>
              </div>
            </article>

            {/* 4. The Emerald Edition (Spans 4 cols) */}
            <article className="lg:col-span-4 group bg-surface-container-low hover:bg-surface-container transition-all duration-500 shadow-md hover:shadow-2xl flex flex-col justify-between overflow-hidden border border-outline-variant/10 hover:border-primary-container/40">
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-surface-container-lowest">
                <img
                  alt={PRODUCTS[3].name}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 cursor-pointer"
                  src={PRODUCTS[3].image}
                  onClick={() => navigate(`/product/${PRODUCTS[3].id}`)}
                />
                <div className="absolute top-5 left-5">
                  <span className="px-3 py-1 bg-secondary-container text-on-secondary-container font-label-sm text-label-sm uppercase">
                    {PRODUCTS[3].tag}
                  </span>
                </div>
                <button
                  aria-label="Toggle Wishlist"
                  className="absolute top-5 right-5 w-10 h-10 bg-surface-container-lowest/80 backdrop-blur-md flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors"
                  onClick={() => toggleWishlist(PRODUCTS[3].id)}
                  type="button"
                >
                  <span className={`material-symbols-outlined text-[20px] ${isInWishlist(PRODUCTS[3].id) ? 'text-primary' : ''}`}>
                    favorite
                  </span>
                </button>
              </div>
              <div className="p-6 space-y-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1 min-w-0">
                    <span className="font-label-sm text-label-sm uppercase text-primary">
                      {PRODUCTS[3].subtitle}
                    </span>
                    <h3
                      className="font-headline-sm text-headline-sm text-on-surface truncate cursor-pointer hover:text-primary transition-colors"
                      onClick={() => navigate(`/product/${PRODUCTS[3].id}`)}
                    >
                      {PRODUCTS[3].name}
                    </h3>
                  </div>
                  <span className="font-title-md text-title-md text-primary whitespace-nowrap">
                    {formatPrice(PRODUCTS[3].price)}
                  </span>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2">
                  {PRODUCTS[3].description}
                </p>
                <div className="flex items-center justify-between pt-2 border-t border-outline-variant/15">
                  <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">
                    {PRODUCTS[3].capacity} · Lacquered
                  </span>
                  <button
                    className="px-5 py-2.5 bg-primary text-on-primary font-label-md text-label-md uppercase hover:bg-primary-fixed transition-colors"
                    onClick={() => addToCart(PRODUCTS[3])}
                    type="button"
                  >
                    Quick Add
                  </button>
                </div>
              </div>
            </article>

            {/* 5. The Titanium Elite (Spans 4 cols) */}
            <article className="lg:col-span-4 group bg-surface-container-low hover:bg-surface-container transition-all duration-500 shadow-md hover:shadow-2xl flex flex-col justify-between overflow-hidden border border-outline-variant/10 hover:border-primary-container/40">
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-surface-container-lowest">
                <img
                  alt={PRODUCTS[4].name}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 cursor-pointer"
                  src={PRODUCTS[4].image}
                  onClick={() => navigate(`/product/${PRODUCTS[4].id}`)}
                />
                <div className="absolute top-5 left-5">
                  <span className="px-3 py-1 bg-secondary-container text-on-secondary-container font-label-sm text-label-sm uppercase">
                    {PRODUCTS[4].tag}
                  </span>
                </div>
                <button
                  aria-label="Toggle Wishlist"
                  className="absolute top-5 right-5 w-10 h-10 bg-surface-container-lowest/80 backdrop-blur-md flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors"
                  onClick={() => toggleWishlist(PRODUCTS[4].id)}
                  type="button"
                >
                  <span className={`material-symbols-outlined text-[20px] ${isInWishlist(PRODUCTS[4].id) ? 'text-primary' : ''}`}>
                    favorite
                  </span>
                </button>
              </div>
              <div className="p-6 space-y-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1 min-w-0">
                    <span className="font-label-sm text-label-sm uppercase text-primary">
                      {PRODUCTS[4].subtitle}
                    </span>
                    <h3
                      className="font-headline-sm text-headline-sm text-on-surface truncate cursor-pointer hover:text-primary transition-colors"
                      onClick={() => navigate(`/product/${PRODUCTS[4].id}`)}
                    >
                      {PRODUCTS[4].name}
                    </h3>
                  </div>
                  <span className="font-title-md text-title-md text-primary whitespace-nowrap">
                    {formatPrice(PRODUCTS[4].price)}
                  </span>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2">
                  {PRODUCTS[4].description}
                </p>
                <div className="flex items-center justify-between pt-2 border-t border-outline-variant/15">
                  <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">
                    {PRODUCTS[4].capacity} · Ti-6Al-4V
                  </span>
                  <button
                    className="px-5 py-2.5 bg-primary text-on-primary font-label-md text-label-md uppercase hover:bg-primary-fixed transition-colors"
                    onClick={() => addToCart(PRODUCTS[4])}
                    type="button"
                  >
                    Quick Add
                  </button>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* Bespoke Atelier Inscription Section */}
        <section className="relative w-full py-space-xl bg-surface-container-lowest border-y border-primary-container/20 overflow-hidden" id="atelier">
          <div className="w-full px-6 lg:px-margin">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
              <div className="lg:col-span-6 space-y-6">
                <div className="flex items-center gap-3">
                  <span className="font-label-md text-label-md uppercase text-primary tracking-widest">
                    02 — Personalised Atelier
                  </span>
                </div>
                <h2 className="font-headline-lg text-headline-lg text-on-surface">
                  Inscribed in Gold, Exclusively Yours
                </h2>
                <p className="font-body-lg text-body-lg text-on-surface-variant">
                  Our Geneva workshop employs diamond-drag and fiber laser micromachining to inscribe initials, coats of arms, or significant dates with 0.02mm precision onto the 24k gold collar or body.
                </p>
                <div className="grid grid-cols-2 gap-6 pt-4 border-t border-outline-variant/20">
                  <div className="space-y-1">
                    <span className="font-headline-sm text-[20px] text-primary">0.02 mm</span>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">Micron Engraving Depth</p>
                  </div>
                  <div className="space-y-1">
                    <span className="font-headline-sm text-[20px] text-primary">48 Hours</span>
                    <p className="font-body-sm text-body-sm text-on-surface-variant">Atelier Dispatch Window</p>
                  </div>
                </div>
                <div className="pt-4">
                  <Link
                    to="/engraving"
                    className="inline-flex items-center gap-3 px-8 py-4 bg-primary text-on-primary font-label-lg text-label-lg uppercase hover:bg-primary-fixed transition-all duration-300"
                  >
                    <span>Launch Engraving Studio</span>
                    <span className="material-symbols-outlined text-[18px]">brush</span>
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative aspect-video lg:aspect-square overflow-hidden bg-surface-container-low border border-primary-container/25">
                  <img
                    src={BRAND_ASSETS.artisanMacro}
                    alt="Macro studio photograph of master artisan"
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest/80 via-transparent to-transparent"></div>
                  <div className="absolute bottom-6 left-6 right-6 p-4 bg-surface-container-lowest/80 backdrop-blur-md border border-primary-container/20">
                    <p className="font-label-sm text-label-sm uppercase text-primary">Geneva Atelier</p>
                    <p className="font-body-sm text-body-sm text-on-surface">
                      "Permanence is not the absence of change, but the endurance of intention."
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Four Disciplines of Permanence Banner */}
        <section className="w-full px-6 lg:px-margin py-space-xl">
          <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
            <span className="font-label-md text-label-md uppercase text-primary tracking-widest">
              03 — Craftsmanship Protocol
            </span>
            <h2 className="font-headline-lg text-headline-lg text-on-surface">
              Four Disciplines of Permanence
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Every AUREVIA silhouette conforms to rigid horological benchmarks before earning the Geneva crest stamp.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
            <div className="p-8 bg-surface-container-low border border-outline-variant/15 space-y-4 hover:border-primary-container/40 transition-colors">
              <span className="font-headline-sm text-[28px] text-primary">01</span>
              <h3 className="font-headline-sm text-[20px] text-on-surface">Aerospace Grade 5</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Titanium alloy Ti-6Al-4V machined to 10-micron tolerances, immune to saline oxidation and acidic degradation.
              </p>
            </div>

            <div className="p-8 bg-surface-container-low border border-outline-variant/15 space-y-4 hover:border-primary-container/40 transition-colors">
              <span className="font-headline-sm text-[28px] text-primary">02</span>
              <h3 className="font-headline-sm text-[20px] text-on-surface">Mouth-Blown Crystal</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                100% lead-free Murano optical crystal, ensuring zero ionic leeching and undisturbed mineral palate fidelity.
              </p>
            </div>

            <div className="p-8 bg-surface-container-low border border-outline-variant/15 space-y-4 hover:border-primary-container/40 transition-colors">
              <span className="font-headline-sm text-[28px] text-primary">03</span>
              <h3 className="font-headline-sm text-[20px] text-on-surface">24K Champagne PVD</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Multi-layer vacuum plasma deposition that fuses molecular gold to surgical steel for generational wear.
              </p>
            </div>

            <div className="p-8 bg-surface-container-low border border-outline-variant/15 space-y-4 hover:border-primary-container/40 transition-colors">
              <span className="font-headline-sm text-[28px] text-primary">04</span>
              <h3 className="font-headline-sm text-[20px] text-on-surface">Zero-Plastic Mandate</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Constructed entirely devoid of synthetic polymers. Medical silicone seals ensure pure liquid containment.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};
