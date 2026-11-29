import React, { useState } from 'react';
import { PRODUCTS } from '../data/products';
import { useShop } from '../context/ShopContext';

export const EngravingPage = () => {
  const { addToCart, formatPrice } = useShop();

  const [selectedProductId, setSelectedProductId] = useState(PRODUCTS[0].id);
  const [inscriptionText, setInscriptionText] = useState("A. MEHTA");
  const [selectedFont, setSelectedFont] = useState("Playfair Display");
  const [selectedPlacement, setSelectedPlacement] = useState("Collar Ring");
  const [selectedFinish, setSelectedFinish] = useState("24K Champagne Gold");

  const currentProduct = PRODUCTS.find((p) => p.id === selectedProductId) || PRODUCTS[0];

  const fonts = [
    { name: "Roman Serif", value: "Playfair Display", class: "font-headline-sm" },
    { name: "Classic Architectural", value: "Cinzel", class: "font-serif tracking-widest" },
    { name: "Modern Minimalist", value: "Inter", class: "font-label-lg tracking-widest" }
  ];

  const placements = [
    { name: "Collar Ring", desc: "Circumferential inscription on 24k gold cap collar" },
    { name: "Base Horizon", desc: "Subtle hairline etching along lower perimeter" },
    { name: "Vertical Flank", desc: "Architectural vertical monogram down vessel spine" }
  ];

  const finishes = [
    { name: "24K Champagne Gold", desc: "Gold foil laser infill" },
    { name: "Subtle Silver", desc: "Brushed rhodium contrast" },
    { name: "Obsidian Deboss", desc: "Tone-on-tone matte shadow relief" }
  ];

  const handleAcquireEngraved = () => {
    const engraving = {
      text: inscriptionText.trim() || "BESPOKE",
      font: selectedFont,
      placement: selectedPlacement,
      finish: selectedFinish
    };
    addToCart(currentProduct, currentProduct.capacity, 1, engraving);
  };

  return (
    <main className="w-full pt-20 bg-surface min-h-screen">
      <div className="w-full px-6 lg:px-margin py-12 space-y-12">
        {/* Header */}
        <div className="border-b border-outline-variant/20 pb-8 space-y-3">
          <span className="font-label-md text-label-md uppercase text-primary tracking-widest">
            Geneva Bespoke Atelier
          </span>
          <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface">
            Personalised Name Engraving
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
            Entrust our master craftsmen to inscribe your monogram, familial coat of arms, or milestone dates with 0.02mm diamond-drag precision.
          </p>
        </div>

        {/* Studio Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
          {/* Live Vessel Simulation Display (6 cols) */}
          <div className="lg:col-span-6 bg-surface-container-lowest border border-primary-container/30 p-8 shadow-2xl space-y-6">
            <div className="flex items-center justify-between border-b border-outline-variant/20 pb-4">
              <span className="font-label-sm text-label-sm uppercase text-primary">Live Atelier Visualisation</span>
              <span className="font-label-sm text-label-sm text-on-surface-variant">0.02 mm Vector Simulation</span>
            </div>

            {/* Simulated Vessel with Inscription Overlay */}
            <div className="relative aspect-[3/4] w-full max-w-md mx-auto overflow-hidden bg-surface-container-lowest flex items-center justify-center">
              <img
                src={currentProduct.image}
                alt={currentProduct.name}
                className="w-full h-full object-cover object-center scale-95"
              />

              {/* Dynamic Live Inscription Overlay */}
              {selectedPlacement === "Collar Ring" && (
                <div className="absolute top-[28%] left-0 right-0 text-center px-4">
                  <div className="inline-block px-4 py-1 bg-surface-container-lowest/80 backdrop-blur-sm border border-primary/40 shadow-xl">
                    <span
                      style={{ fontFamily: selectedFont }}
                      className={`text-[15px] tracking-[0.25em] uppercase font-medium ${
                        selectedFinish === "Subtle Silver"
                          ? "text-slate-200"
                          : selectedFinish === "Obsidian Deboss"
                          ? "text-neutral-500"
                          : "text-primary"
                      }`}
                    >
                      {inscriptionText || "YOUR NAME"}
                    </span>
                  </div>
                </div>
              )}

              {selectedPlacement === "Base Horizon" && (
                <div className="absolute bottom-[20%] left-0 right-0 text-center px-4">
                  <div className="inline-block px-4 py-1 bg-surface-container-lowest/80 backdrop-blur-sm border border-primary/40 shadow-xl">
                    <span
                      style={{ fontFamily: selectedFont }}
                      className={`text-[14px] tracking-[0.2em] uppercase font-medium ${
                        selectedFinish === "Subtle Silver"
                          ? "text-slate-200"
                          : selectedFinish === "Obsidian Deboss"
                          ? "text-neutral-500"
                          : "text-primary"
                      }`}
                    >
                      {inscriptionText || "YOUR NAME"}
                    </span>
                  </div>
                </div>
              )}

              {selectedPlacement === "Vertical Flank" && (
                <div className="absolute top-1/2 -translate-y-1/2 right-12">
                  <div className="px-2 py-4 bg-surface-container-lowest/80 backdrop-blur-sm border border-primary/40 shadow-xl">
                    <span
                      style={{ fontFamily: selectedFont, writingMode: "vertical-rl" }}
                      className={`text-[14px] tracking-[0.3em] uppercase font-medium ${
                        selectedFinish === "Subtle Silver"
                          ? "text-slate-200"
                          : selectedFinish === "Obsidian Deboss"
                          ? "text-neutral-500"
                          : "text-primary"
                      }`}
                    >
                      {inscriptionText || "YOUR NAME"}
                    </span>
                  </div>
                </div>
              )}
            </div>

            <div className="p-4 bg-surface-container-low border border-outline-variant/20 flex items-center justify-between text-body-sm">
              <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">Selected Specimen</span>
              <span className="font-headline-sm text-[16px] text-on-surface">{currentProduct.name} ({currentProduct.capacity})</span>
            </div>
          </div>

          {/* Bespoke Customization Controls (6 cols) */}
          <div className="lg:col-span-6 bg-surface-container-low border border-outline-variant/20 p-8 space-y-8 shadow-xl">
            {/* Select Silhouette */}
            <div className="space-y-3">
              <label className="font-label-sm text-label-sm uppercase tracking-wider text-primary block">
                1. Select Vessel Silhouette
              </label>
              <select
                value={selectedProductId}
                onChange={(e) => setSelectedProductId(e.target.value)}
                className="w-full bg-surface-container border border-outline-variant/40 text-on-surface px-4 py-3 font-title-sm text-title-sm outline-none focus:border-primary"
              >
                {PRODUCTS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} — {formatPrice(p.price)} ({p.material})
                  </option>
                ))}
              </select>
            </div>

            {/* Inscription Text Input */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <label className="font-label-sm text-label-sm uppercase tracking-wider text-primary">
                  2. Inscription Characters
                </label>
                <span className="font-label-sm text-[11px] text-on-surface-variant">
                  {inscriptionText.length} / 16 Max
                </span>
              </div>
              <input
                type="text"
                maxLength={16}
                value={inscriptionText}
                onChange={(e) => setInscriptionText(e.target.value.toUpperCase())}
                placeholder="ENTER MONOGRAM OR FULL NAME"
                className="w-full bg-surface-container border border-primary-container/50 text-primary px-4 py-3 font-headline-sm text-[18px] uppercase tracking-widest outline-none focus:border-primary"
              />
              <p className="font-body-sm text-[12px] text-on-surface-variant">
                Latin characters, Roman numerals, and punctuation standard. Family crests require concierge vector upload.
              </p>
            </div>

            {/* Typography Selection */}
            <div className="space-y-3">
              <label className="font-label-sm text-label-sm uppercase tracking-wider text-primary block">
                3. Horological Typography Style
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {fonts.map((f) => (
                  <button
                    key={f.value}
                    type="button"
                    onClick={() => setSelectedFont(f.value)}
                    className={`p-3 text-left border transition-all ${
                      selectedFont === f.value
                        ? "bg-surface-container-high border-primary text-primary"
                        : "bg-surface-container border-outline-variant/30 text-on-surface hover:border-primary/40"
                    }`}
                  >
                    <p className="font-label-sm text-[11px] uppercase">{f.name}</p>
                    <p style={{ fontFamily: f.value }} className="text-[14px] mt-1 truncate">
                      Aa Bb 123
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* Placement Selection */}
            <div className="space-y-3">
              <label className="font-label-sm text-label-sm uppercase tracking-wider text-primary block">
                4. Placement Architecture
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {placements.map((plc) => (
                  <button
                    key={plc.name}
                    type="button"
                    onClick={() => setSelectedPlacement(plc.name)}
                    className={`p-3 text-left border transition-all ${
                      selectedPlacement === plc.name
                        ? "bg-surface-container-high border-primary text-primary"
                        : "bg-surface-container border-outline-variant/30 text-on-surface hover:border-primary/40"
                    }`}
                  >
                    <p className="font-label-sm text-[11px] uppercase font-semibold">{plc.name}</p>
                    <p className="font-body-sm text-[11px] text-on-surface-variant mt-1">{plc.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Finish Selection */}
            <div className="space-y-3">
              <label className="font-label-sm text-label-sm uppercase tracking-wider text-primary block">
                5. Inscription Finish Protocol
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {finishes.map((fin) => (
                  <button
                    key={fin.name}
                    type="button"
                    onClick={() => setSelectedFinish(fin.name)}
                    className={`p-3 text-left border transition-all ${
                      selectedFinish === fin.name
                        ? "bg-surface-container-high border-primary text-primary"
                        : "bg-surface-container border-outline-variant/30 text-on-surface hover:border-primary/40"
                    }`}
                  >
                    <p className="font-label-sm text-[11px] uppercase font-semibold">{fin.name}</p>
                    <p className="font-body-sm text-[11px] text-on-surface-variant mt-1">{fin.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Price & Acquisition */}
            <div className="pt-6 border-t border-outline-variant/20 space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <span className="font-label-sm text-label-sm uppercase text-on-surface-variant block">Total Acquisition</span>
                  <span className="font-headline-sm text-headline-sm text-primary">
                    {formatPrice(currentProduct.price + 1500)}
                  </span>
                </div>
                <span className="font-label-sm text-[11px] uppercase text-on-surface-variant">
                  Includes ₹1,500 Precision Atelier Fee
                </span>
              </div>

              <button
                type="button"
                onClick={handleAcquireEngraved}
                className="w-full py-4 bg-primary text-on-primary font-label-lg text-label-lg uppercase tracking-wider hover:bg-primary-fixed transition-colors shadow-2xl flex items-center justify-center gap-3"
              >
                <span>Acquire Inscribed Vessel</span>
                <span className="material-symbols-outlined text-[20px]">brush</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
