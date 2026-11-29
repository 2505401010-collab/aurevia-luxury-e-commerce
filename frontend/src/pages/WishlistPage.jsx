import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { PRODUCTS } from '../data/products';

export const WishlistPage = () => {
  const { wishlist, toggleWishlist, addToCart, formatPrice, showToast } = useShop();
  const navigate = useNavigate();

  const wishlistedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    showToast("Private curation link copied to clipboard");
  };

  return (
    <main className="w-full pt-20 bg-surface min-h-screen">
      <div className="w-full px-6 lg:px-margin py-12 space-y-12">
        {/* Header */}
        <div className="border-b border-outline-variant/20 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="font-label-md text-label-md uppercase text-primary tracking-widest">
              Private Salon
            </span>
            <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface">
              Your Private Curation
            </h1>
            <p className="font-body-md text-body-md text-on-surface-variant pt-1">
              Curated vessels marked for future acquisition or bespoke commissioning.
            </p>
          </div>

          {wishlistedProducts.length > 0 && (
            <button
              type="button"
              onClick={handleShare}
              className="flex items-center gap-2 px-5 py-2.5 border border-primary-container/40 text-on-surface hover:text-primary hover:border-primary font-label-md text-label-md uppercase transition-colors"
            >
              <span className="material-symbols-outlined text-[18px]">share</span>
              Share Curation
            </button>
          )}
        </div>

        {wishlistedProducts.length === 0 ? (
          <div className="text-center py-24 bg-surface-container-low border border-outline-variant/20 p-12 space-y-6">
            <span className="material-symbols-outlined text-[64px] text-primary/50">favorite</span>
            <h2 className="font-headline-md text-headline-md text-on-surface">Your Curation is Empty</h2>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-md mx-auto">
              You have not marked any vessels in your private curation. Discover our five permanent silhouettes to begin curating.
            </p>
            <Link
              to="/shop"
              className="inline-block px-8 py-3.5 bg-primary text-on-primary font-label-md text-label-md uppercase tracking-wider hover:bg-primary-fixed transition-colors"
            >
              Explore the Archive
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
            {wishlistedProducts.map((product) => (
              <article
                key={product.id}
                className="group bg-surface-container-low border border-outline-variant/15 hover:border-primary-container/40 transition-all p-6 space-y-6 flex flex-col justify-between"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-surface-container-lowest">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 cursor-pointer"
                    onClick={() => navigate(`/product/${product.id}`)}
                  />
                  <button
                    type="button"
                    onClick={() => toggleWishlist(product.id)}
                    className="absolute top-4 right-4 w-9 h-9 bg-surface-container-lowest/80 backdrop-blur-md flex items-center justify-center text-primary hover:text-error transition-colors"
                    title="Remove from Curation"
                  >
                    <span className="material-symbols-outlined text-[18px]">close</span>
                  </button>
                  <div className="absolute top-4 left-4">
                    <span className="px-2.5 py-1 bg-secondary-container text-on-secondary-container font-label-sm text-[10px] uppercase">
                      {product.tag}
                    </span>
                  </div>
                </div>

                <div className="space-y-3 flex-1 flex flex-col justify-between">
                  <div className="space-y-1">
                    <span className="font-label-sm text-[10px] uppercase text-primary">{product.subtitle}</span>
                    <h3
                      className="font-headline-sm text-headline-sm text-on-surface cursor-pointer hover:text-primary transition-colors truncate"
                      onClick={() => navigate(`/product/${product.id}`)}
                    >
                      {product.name}
                    </h3>
                    <p className="font-title-md text-title-md text-primary">{formatPrice(product.price)}</p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2 pt-1">
                      {product.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-outline-variant/15 flex gap-2">
                    <button
                      type="button"
                      onClick={() => addToCart(product)}
                      className="flex-1 py-3 bg-primary text-on-primary font-label-md text-label-md uppercase tracking-wider hover:bg-primary-fixed transition-colors"
                    >
                      Acquire to Bag
                    </button>
                    <Link
                      to={`/product/${product.id}`}
                      className="px-4 py-3 border border-outline-variant/40 hover:border-primary text-on-surface font-label-md text-label-md uppercase transition-colors"
                    >
                      View
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
};
