import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { COLLECTIONS, PRODUCTS } from '../data/products';
import { useShop } from '../context/ShopContext';

export const CollectionsPage = () => {
  const { formatPrice, addToCart } = useShop();
  const navigate = useNavigate();

  return (
    <main className="w-full pt-20 bg-surface min-h-screen">
      <div className="w-full px-6 lg:px-margin py-12 space-y-16">
        {/* Header */}
        <div className="border-b border-outline-variant/20 pb-8 space-y-4">
          <span className="font-label-md text-label-md uppercase text-primary tracking-widest">
            AUREVIA Curated Lines
          </span>
          <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface">
            The Exclusive Collections
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
            Each collection explores a distinct philosophical discipline: nocturnal minimalism, sovereign gold horology, optical crystal clarity, and aerospace metallurgy.
          </p>
        </div>

        {/* Collections Editorial Stack */}
        <div className="space-y-24">
          {COLLECTIONS.map((col, idx) => {
            const collectionProducts = PRODUCTS.filter(p => col.productIds.includes(p.id));
            const isReversed = idx % 2 === 1;

            return (
              <section key={col.id} className="space-y-8">
                <div className={`grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center ${isReversed ? 'lg:flex-row-reverse' : ''}`}>
                  {/* Hero Visual */}
                  <div className={`lg:col-span-6 ${isReversed ? 'lg:order-2' : ''}`}>
                    <div className="relative aspect-[16/10] overflow-hidden bg-surface-container-lowest border border-primary-container/20 group">
                      <img
                        src={col.heroImage}
                        alt={col.name}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest/80 via-transparent to-transparent"></div>
                      <div className="absolute top-5 left-5">
                        <span className="px-3 py-1 bg-surface-container-lowest/80 backdrop-blur-md text-primary font-label-sm text-label-sm uppercase border border-primary-container/30">
                          Curated Line 0{idx + 1}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Editorial Text */}
                  <div className={`lg:col-span-6 space-y-6 ${isReversed ? 'lg:order-1' : ''}`}>
                    <span className="font-label-sm text-label-sm uppercase text-primary tracking-widest">
                      {col.tagline}
                    </span>
                    <h2 className="font-headline-lg text-headline-lg text-on-surface">
                      {col.name}
                    </h2>
                    <p className="font-body-lg text-body-lg text-on-surface-variant">
                      {col.description}
                    </p>
                    <div className="pt-2 flex flex-wrap gap-4">
                      <Link
                        to="/shop"
                        className="px-6 py-3 bg-primary text-on-primary font-label-md text-label-md uppercase tracking-wider hover:bg-primary-fixed transition-colors"
                      >
                        Explore Collection Pieces
                      </Link>
                      <Link
                        to="/engraving"
                        className="px-6 py-3 border border-outline-variant/40 hover:border-primary text-on-surface font-label-md text-label-md uppercase tracking-wider transition-colors"
                      >
                        Bespoke Engraving
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Sub-grid of vessels in this collection */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-6">
                  {collectionProducts.map((product) => (
                    <div
                      key={product.id}
                      className="p-5 bg-surface-container-low border border-outline-variant/15 flex items-center gap-4 hover:border-primary-container/40 transition-colors group cursor-pointer"
                      onClick={() => navigate(`/product/${product.id}`)}
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-20 h-20 object-cover bg-surface-container-lowest"
                      />
                      <div className="min-w-0 flex-1 space-y-1">
                        <span className="font-label-sm text-[10px] uppercase text-primary block truncate">
                          {product.subtitle}
                        </span>
                        <h4 className="font-headline-sm text-[16px] text-on-surface truncate group-hover:text-primary transition-colors">
                          {product.name}
                        </h4>
                        <p className="font-title-sm text-[14px] text-primary">
                          {formatPrice(product.price)}
                        </p>
                      </div>
                      <span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors text-[20px]">
                        arrow_forward
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        {/* Private Commissioning Banner */}
        <section className="p-12 bg-surface-container-low border border-primary-container/30 space-y-6">
          <div className="max-w-3xl space-y-3">
            <span className="font-label-sm text-label-sm uppercase text-primary tracking-widest">
              Haute Horlogerie Custom Service
            </span>
            <h3 className="font-headline-lg text-headline-lg text-on-surface">
              Bespoke Commissioning &amp; Private Engraving
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Looking for singular one-of-a-kind vessels set with precious minerals, family crest heraldry, or sovereign diplomatic gift suites? Consult directly with our Geneva master jewelers and metallurgy atelier.
            </p>
          </div>
          <div className="pt-2 flex flex-wrap gap-4">
            <Link
              to="/contact"
              className="px-8 py-3.5 bg-primary text-on-primary font-label-md text-label-md uppercase tracking-wider hover:bg-primary-fixed transition-colors"
            >
              Initiate Private Inquiry
            </Link>
            <Link
              to="/engraving"
              className="px-8 py-3.5 bg-surface-container border border-outline-variant/30 text-on-surface font-label-md text-label-md uppercase tracking-wider hover:border-primary transition-colors"
            >
              Online Inscription Studio
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
};
