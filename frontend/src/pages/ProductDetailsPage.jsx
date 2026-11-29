import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { PRODUCTS, BRAND_ASSETS } from '../data/products';
import { useShop } from '../context/ShopContext';

export const ProductDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isInWishlist, formatPrice } = useShop();

  const product = PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];
  const [selectedImage, setSelectedImage] = useState(product.gallery?.[0] || product.image);
  const [selectedCapacity, setSelectedCapacity] = useState(product.capacityOptions?.[0] || product.capacity);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("specs");
  const [engravingText, setEngravingText] = useState("");
  const [isEngravingExpanded, setIsEngravingExpanded] = useState(false);

  // Update selected image if product changed
  React.useEffect(() => {
    setSelectedImage(product.gallery?.[0] || product.image);
    setSelectedCapacity(product.capacityOptions?.[0] || product.capacity);
  }, [product]);

  const handleAcquire = () => {
    const engraving = engravingText.trim()
      ? { text: engravingText.trim().toUpperCase(), font: "Cinzel Serif", placement: "Collar Ring" }
      : null;
    addToCart(product, selectedCapacity, quantity, engraving);
  };

  const handleInstantBuy = () => {
    handleAcquire();
    navigate('/checkout');
  };

  return (
    <main className="w-full pt-20 bg-surface min-h-screen">
      <div className="w-full px-6 lg:px-margin py-12 space-y-16">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">
          <Link to="/" className="hover:text-primary transition-colors">Home</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-primary transition-colors">Vessels</Link>
          <span>/</span>
          <span className="text-primary truncate">{product.name}</span>
        </nav>

        {/* Product Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
          {/* Gallery Column (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-container-lowest border border-primary-container/20 shadow-2xl">
              <img
                src={selectedImage}
                alt={product.name}
                className="w-full h-full object-cover object-center transition-all duration-700"
              />
              <div className="absolute top-5 left-5">
                <span className="px-3 py-1 bg-secondary-container text-on-secondary-container font-label-sm text-label-sm uppercase">
                  {product.tag}
                </span>
              </div>
              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                className="absolute top-5 right-5 w-12 h-12 bg-surface-container-lowest/80 backdrop-blur-md flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors"
                aria-label="Wishlist"
              >
                <span className={`material-symbols-outlined text-[24px] ${isInWishlist(product.id) ? 'text-primary' : ''}`}>
                  favorite
                </span>
              </button>
            </div>

            {/* Thumbnail Row */}
            {product.gallery && product.gallery.length > 1 && (
              <div className="flex gap-4 overflow-x-auto pb-2">
                {product.gallery.map((img, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setSelectedImage(img)}
                    className={`relative w-24 h-24 shrink-0 overflow-hidden bg-surface-container-lowest border-2 transition-all ${
                      selectedImage === img
                        ? "border-primary opacity-100"
                        : "border-outline-variant/30 opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img src={img} alt={`View ${i + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Purchasing Dossier Column (5 cols) */}
          <div className="lg:col-span-5 space-y-8 bg-surface-container-low p-8 border border-outline-variant/20 shadow-xl">
            <div className="space-y-2 border-b border-outline-variant/20 pb-6">
              <span className="font-label-sm text-label-sm uppercase text-primary tracking-widest">
                {product.edition}
              </span>
              <h1 className="font-display-lg text-[36px] lg:text-[42px] leading-tight text-on-surface">
                {product.name}
              </h1>
              <p className="font-label-md text-label-md uppercase text-on-surface-variant">
                {product.subtitle}
              </p>
              <div className="flex items-center gap-4 pt-2">
                <span className="font-headline-md text-headline-md text-primary">
                  {formatPrice(product.price)}
                </span>
                <span className="line-through font-title-sm text-on-surface-variant/60">
                  {formatPrice(product.originalPrice)}
                </span>
                <span className="px-2 py-0.5 bg-primary/10 border border-primary/30 text-primary font-label-sm text-[10px] uppercase">
                  Geneva Direct
                </span>
              </div>
            </div>

            {/* Vessel Description */}
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
              {product.description}
            </p>

            {/* Capacity Selector */}
            <div className="space-y-3">
              <div className="flex justify-between items-center font-label-sm text-label-sm uppercase">
                <span className="text-on-surface">Select Capacity</span>
                <span className="text-primary">{selectedCapacity}</span>
              </div>
              <div className="flex flex-wrap gap-3">
                {product.capacityOptions?.map((cap) => (
                  <button
                    key={cap}
                    type="button"
                    onClick={() => setSelectedCapacity(cap)}
                    className={`px-5 py-2.5 font-label-md text-label-md uppercase tracking-wider transition-all ${
                      selectedCapacity === cap
                        ? "bg-primary text-on-primary font-semibold"
                        : "bg-surface-container border border-outline-variant/30 text-on-surface hover:border-primary/50"
                    }`}
                  >
                    {cap}
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Engraving Accordion */}
            <div className="border border-outline-variant/30 p-4 bg-surface-container/60 space-y-3">
              <div
                className="flex items-center justify-between cursor-pointer select-none"
                onClick={() => setIsEngravingExpanded(!isEngravingExpanded)}
              >
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-[20px]">brush</span>
                  <span className="font-label-md text-label-md uppercase text-on-surface">
                    Bespoke Collar Inscription (+₹1,500)
                  </span>
                </div>
                <span className="material-symbols-outlined text-[20px] text-on-surface-variant">
                  {isEngravingExpanded ? 'expand_less' : 'expand_more'}
                </span>
              </div>

              {isEngravingExpanded && (
                <div className="pt-3 space-y-3 border-t border-outline-variant/20 animate-fade-in">
                  <p className="font-body-sm text-[12px] text-on-surface-variant">
                    0.02mm diamond-drag micro-engraved on the 24k gold collar. Up to 12 characters.
                  </p>
                  <input
                    type="text"
                    maxLength={12}
                    value={engravingText}
                    onChange={(e) => setEngravingText(e.target.value.toUpperCase())}
                    placeholder="E.G. A. MEHTA"
                    className="w-full bg-surface-container-low border border-primary-container/40 px-3 py-2 text-primary font-headline-sm text-[14px] uppercase tracking-widest outline-none"
                  />
                  <div className="flex justify-between items-center text-[10px] font-label-sm text-on-surface-variant uppercase">
                    <span>{engravingText.length} / 12 Characters</span>
                    <Link to="/engraving" className="text-primary hover:underline">
                      Advanced Engraving Studio →
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Quantity Stepper & CTAs */}
            <div className="space-y-4 pt-2">
              <div className="flex items-center gap-4">
                <div className="flex items-center border border-outline-variant/30 bg-surface-container">
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-12 flex items-center justify-center text-on-surface hover:text-primary transition-colors"
                  >
                    -
                  </button>
                  <span className="w-12 text-center font-headline-sm text-[16px] text-on-surface">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-12 flex items-center justify-center text-on-surface hover:text-primary transition-colors"
                  >
                    +
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAcquire}
                  className="flex-1 py-3.5 bg-primary text-on-primary font-label-lg text-label-lg uppercase tracking-wider hover:bg-primary-fixed transition-colors shadow-lg"
                >
                  Acquire to Bag
                </button>
              </div>

              <button
                type="button"
                onClick={handleInstantBuy}
                className="w-full py-3.5 bg-surface-container-high border border-primary-container/40 text-on-surface font-label-lg text-label-lg uppercase tracking-wider hover:border-primary hover:text-primary transition-colors"
              >
                Instant White-Glove Checkout
              </button>
            </div>

            {/* Maison Guarantees */}
            <div className="pt-6 border-t border-outline-variant/20 grid grid-cols-2 gap-4 text-on-surface-variant font-label-sm text-[11px] uppercase">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[18px]">verified</span>
                <span>Geneva Certified</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[18px]">local_shipping</span>
                <span>White-Glove Courier</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[18px]">shield</span>
                <span>Lifetime Guarantee</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[18px]">redeem</span>
                <span>Velvet Presentation Box</span>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Tabs: Specifications, Craftsmanship, Reviews */}
        <section className="bg-surface-container-low border border-outline-variant/20 p-8 space-y-8">
          <div className="flex border-b border-outline-variant/20 gap-8">
            <button
              onClick={() => setActiveTab("specs")}
              className={`pb-4 font-label-md text-label-md uppercase tracking-wider transition-colors ${
                activeTab === "specs"
                  ? "text-primary border-b-2 border-primary font-semibold"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              Technical Specifications
            </button>
            <button
              onClick={() => setActiveTab("craft")}
              className={`pb-4 font-label-md text-label-md uppercase tracking-wider transition-colors ${
                activeTab === "craft"
                  ? "text-primary border-b-2 border-primary font-semibold"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              Atelier Engineering
            </button>
            <button
              onClick={() => setActiveTab("reviews")}
              className={`pb-4 font-label-md text-label-md uppercase tracking-wider transition-colors ${
                activeTab === "reviews"
                  ? "text-primary border-b-2 border-primary font-semibold"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              Client Dossier Reviews ({product.reviewsCount})
            </button>
          </div>

          {activeTab === "specs" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
              {Object.entries(product.specs || {}).map(([key, val]) => (
                <div key={key} className="flex justify-between py-3 border-b border-outline-variant/15 text-body-sm">
                  <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">{key}</span>
                  <span className="font-body-sm text-on-surface text-right max-w-xs">{val}</span>
                </div>
              ))}
            </div>
          )}

          {activeTab === "craft" && (
            <div className="space-y-6 max-w-3xl">
              <h3 className="font-headline-sm text-headline-sm text-on-surface">The Science of Thermal Permanence</h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Standard insulated bottles utilize thin wall stampings that leak thermal energy through neck conduction. AUREVIA employs a dual-chamber vacuum enclosure with micro-copper reflective shielding between the internal 316L chambers.
              </p>
              <div className="grid grid-cols-3 gap-6 pt-4">
                <div className="p-4 bg-surface-container border border-outline-variant/20">
                  <p className="font-headline-sm text-[24px] text-primary">&lt; 4°C</p>
                  <p className="font-label-sm text-[11px] uppercase text-on-surface-variant">Maintained for 36 Hours</p>
                </div>
                <div className="p-4 bg-surface-container border border-outline-variant/20">
                  <p className="font-headline-sm text-[24px] text-primary">&gt; 65°C</p>
                  <p className="font-label-sm text-[11px] uppercase text-on-surface-variant">Piping Hot for 24 Hours</p>
                </div>
                <div className="p-4 bg-surface-container border border-outline-variant/20">
                  <p className="font-headline-sm text-[24px] text-primary">0.00%</p>
                  <p className="font-label-sm text-[11px] uppercase text-on-surface-variant">Condensation Exterior</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === "reviews" && (
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <span className="font-headline-lg text-[32px] text-primary">{product.rating}</span>
                <div>
                  <div className="flex text-primary">★★★★★</div>
                  <span className="font-label-sm text-[11px] uppercase text-on-surface-variant">
                    Based on {product.reviewsCount} Verified Private Acquisitions
                  </span>
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t border-outline-variant/20">
                <div className="p-5 bg-surface-container border border-outline-variant/15 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-headline-sm text-[15px] text-on-surface">Lord Henry V. · London</span>
                    <span className="font-label-sm text-[11px] text-primary">Verified Patron</span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    "The tactile balance of The Royal Noir rivals my Patek Philippe calatravas. The matte finish repels fingerprints effortlessly, and the weight in the hand is sublime."
                  </p>
                </div>

                <div className="p-5 bg-surface-container border border-outline-variant/15 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-headline-sm text-[15px] text-on-surface">Camille Dupont · Geneva</span>
                    <span className="font-label-sm text-[11px] text-primary">Verified Patron</span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    "The laser engraving on the 24k gold collar is microscopic perfection. It has become an essential companion at our St. Moritz retreat."
                  </p>
                </div>
              </div>
            </div>
          )}
        </section>
      </div>
    </main>
  );
};
