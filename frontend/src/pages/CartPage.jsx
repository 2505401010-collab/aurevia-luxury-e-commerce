import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { BRAND_ASSETS } from '../data/products';

export const CartPage = () => {
  const {
    cart,
    updateQuantity,
    removeFromCart,
    clearCart,
    giftWrapping,
    setGiftWrapping,
    promoCode,
    setPromoCode,
    appliedPromo,
    applyPromoCode,
    removePromoCode,
    cartSubtotal,
    discountAmount,
    shippingFee,
    cartTotal,
    formatPrice
  } = useShop();

  const navigate = useNavigate();

  const handleApplyPromo = (e) => {
    e.preventDefault();
    applyPromoCode(promoCode);
  };

  return (
    <main className="w-full pt-20 bg-surface min-h-screen">
      <div className="w-full px-6 lg:px-margin py-12 space-y-12">
        {/* Header */}
        <div className="border-b border-outline-variant/20 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="font-label-md text-label-md uppercase text-primary tracking-widest">
              Private Allocation
            </span>
            <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface">
              Your Acquisition Bag
            </h1>
          </div>
          {cart.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="font-label-sm text-label-sm uppercase text-on-surface-variant hover:text-error transition-colors"
            >
              Empty Bag
            </button>
          )}
        </div>

        {cart.length === 0 ? (
          <div className="text-center py-24 bg-surface-container-low border border-outline-variant/20 p-12 space-y-6">
            <span className="material-symbols-outlined text-[64px] text-primary/50">shopping_bag</span>
            <h2 className="font-headline-md text-headline-md text-on-surface">Your Acquisition Bag is Empty</h2>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-md mx-auto">
              Your curated bag contains no reserved vessels. Explore our Signature Archive or commission a custom engraving in our Bespoke Atelier.
            </p>
            <div className="pt-2 flex justify-center gap-4">
              <Link
                to="/shop"
                className="px-8 py-3.5 bg-primary text-on-primary font-label-md text-label-md uppercase tracking-wider hover:bg-primary-fixed transition-colors"
              >
                Explore the Archive
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
            {/* Bag Line Items (8 cols) */}
            <div className="lg:col-span-8 space-y-6">
              <div className="divide-y divide-outline-variant/20 bg-surface-container-low border border-outline-variant/20">
                {cart.map((item) => (
                  <div key={item.id} className="p-6 flex flex-col sm:flex-row items-start sm:items-center gap-6">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-24 h-24 object-cover bg-surface-container-lowest shrink-0 border border-outline-variant/30"
                    />

                    <div className="flex-1 min-w-0 space-y-2">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <span className="font-label-sm text-[10px] uppercase text-primary">
                            {item.product.tag}
                          </span>
                          <h3 className="font-headline-sm text-[18px] text-on-surface truncate">
                            {item.product.name}
                          </h3>
                        </div>
                        <span className="font-title-md text-title-md text-primary whitespace-nowrap">
                          {formatPrice(item.price * item.quantity)}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-4 text-on-surface-variant font-label-sm text-[11px] uppercase">
                        <span>Capacity: {item.capacity}</span>
                        <span>Unit: {formatPrice(item.price)}</span>
                      </div>

                      {/* Custom Inscription Details */}
                      {item.engraving && (
                        <div className="p-3 bg-surface-container border border-primary-container/30 text-on-surface space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-primary text-[16px]">brush</span>
                            <span className="font-label-sm text-[11px] uppercase text-primary">
                              Bespoke Inscription: "{item.engraving.text}"
                            </span>
                          </div>
                          <p className="font-body-sm text-[11px] text-on-surface-variant">
                            Font: {item.engraving.font} · Placement: {item.engraving.placement}
                          </p>
                        </div>
                      )}

                      {/* Quantity & Remove */}
                      <div className="flex items-center justify-between pt-2">
                        <div className="flex items-center border border-outline-variant/30 bg-surface-container">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-8 h-8 flex items-center justify-center text-on-surface hover:text-primary transition-colors"
                          >
                            -
                          </button>
                          <span className="w-10 text-center font-headline-sm text-[14px] text-on-surface">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-8 h-8 flex items-center justify-center text-on-surface hover:text-primary transition-colors"
                          >
                            +
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          className="font-label-sm text-label-sm uppercase text-on-surface-variant hover:text-error transition-colors flex items-center gap-1"
                        >
                          <span className="material-symbols-outlined text-[16px]">delete</span>
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Complimentary Luxury Gift Packaging Box */}
              <div className="p-6 bg-surface-container-low border border-outline-variant/20 flex items-start gap-4">
                <img
                  src={BRAND_ASSETS.giftBox}
                  alt="Luxury gift packaging"
                  className="w-20 h-20 object-cover bg-surface-container-lowest border border-outline-variant/30 hidden sm:block"
                />
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-headline-sm text-[16px] text-on-surface">
                      Maison Presentation Coffret
                    </span>
                    <span className="font-label-sm text-[11px] text-primary uppercase">
                      Complimentary
                    </span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    Each vessel is nestled in an obsidian velvet presentation case with 24k gold foil seal, microfiber polishing cloth, and serialized certificate.
                  </p>
                  <label className="flex items-center gap-3 pt-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={giftWrapping}
                      onChange={(e) => setGiftWrapping(e.target.checked)}
                      className="accent-primary w-4 h-4 rounded-none cursor-pointer"
                    />
                    <span className="font-label-sm text-label-sm uppercase text-on-surface">
                      Include Gift Note &amp; Blank Monogram Card
                    </span>
                  </label>
                </div>
              </div>
            </div>

            {/* Financial Summary (4 cols) */}
            <div className="lg:col-span-4 bg-surface-container-low border border-primary-container/30 p-8 space-y-6 shadow-2xl">
              <h2 className="font-headline-sm text-headline-sm text-on-surface border-b border-outline-variant/20 pb-4">
                Acquisition Summary
              </h2>

              <div className="space-y-3 font-body-sm text-body-sm text-on-surface-variant">
                <div className="flex justify-between">
                  <span>Vessels Subtotal</span>
                  <span className="text-on-surface font-medium">{formatPrice(cartSubtotal)}</span>
                </div>

                {appliedPromo && (
                  <div className="flex justify-between text-primary">
                    <span>Privilege Courtesy ({appliedPromo.code})</span>
                    <span>-{formatPrice(discountAmount)}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>White-Glove Courier</span>
                  <span>{shippingFee === 0 ? "Complimentary" : formatPrice(shippingFee)}</span>
                </div>

                <div className="flex justify-between">
                  <span>Geneva Presentation Box</span>
                  <span className="text-primary">Complimentary</span>
                </div>
              </div>

              {/* Promo Code Input */}
              <div className="pt-2 border-t border-outline-variant/15">
                {appliedPromo ? (
                  <div className="flex items-center justify-between p-3 bg-surface-container border border-primary/30">
                    <span className="font-label-sm text-[11px] uppercase text-primary">
                      {appliedPromo.code} Applied (10% Off)
                    </span>
                    <button
                      type="button"
                      onClick={removePromoCode}
                      className="text-on-surface-variant hover:text-error text-xs"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyPromo} className="flex gap-2">
                    <input
                      type="text"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      placeholder="Privilege Code (e.g. ROYALGOLD)"
                      className="flex-1 bg-surface-container border border-outline-variant/30 px-3 py-2 text-on-surface font-label-sm text-label-sm uppercase outline-none focus:border-primary"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 bg-surface-container-high border border-outline-variant/40 text-on-surface font-label-sm text-label-sm uppercase hover:border-primary hover:text-primary transition-colors"
                    >
                      Apply
                    </button>
                  </form>
                )}
              </div>

              {/* Total Row */}
              <div className="pt-4 border-t border-outline-variant/20 flex justify-between items-baseline">
                <span className="font-label-lg text-label-lg uppercase text-on-surface">Total Allocation</span>
                <span className="font-headline-md text-headline-md text-primary">{formatPrice(cartTotal)}</span>
              </div>

              {/* Checkout CTA */}
              <button
                type="button"
                onClick={() => navigate('/checkout')}
                className="w-full py-4 bg-primary text-on-primary font-label-lg text-label-lg uppercase tracking-wider hover:bg-primary-fixed transition-colors shadow-xl"
              >
                Proceed to Private Settlement
              </button>

              <div className="text-center font-label-sm text-[10px] uppercase text-on-surface-variant/70 tracking-wider">
                Encrypted Diplomatic Escrow Protocol · Geneva
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
};
