import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PRODUCTS } from '../data/products';
import { useShop } from '../context/ShopContext';

export const ShopPage = () => {
  const { addToCart, toggleWishlist, isInWishlist, formatPrice } = useShop();
  const navigate = useNavigate();

  const [activeCollection, setActiveCollection] = useState("All");
  const [activeMaterial, setActiveMaterial] = useState("All");
  const [sortBy, setSortBy] = useState("featured");
  const [searchQuery, setSearchQuery] = useState("");

  const collections = ["All", "The Obsidian Series", "The Gilded Heritage", "The Crystal Haute Horlogerie", "The Bespoke Atelier"];
  const materials = ["All", "316L Surgical Steel", "Aerospace Titanium", "Murano Crystal"];

  const filteredProducts = PRODUCTS.filter((p) => {
    const matchesCollection = activeCollection === "All" || p.collection === activeCollection;
    const matchesMaterial =
      activeMaterial === "All" ||
      (activeMaterial === "Aerospace Titanium" && p.material.includes("Titanium")) ||
      (activeMaterial === "Murano Crystal" && p.material.includes("Crystal")) ||
      (activeMaterial === "316L Surgical Steel" && p.material.includes("316L"));
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCollection && matchesMaterial && matchesSearch;
  }).sort((a, b) => {
    if (sortBy === "price-low") return a.price - b.price;
    if (sortBy === "price-high") return b.price - a.price;
    return 0; // featured default
  });

  return (
    <main className="w-full pt-20 bg-surface min-h-screen">
      <div className="w-full px-6 lg:px-margin py-12 space-y-12">
        {/* Editorial Page Header */}
        <div className="border-b border-outline-variant/20 pb-8 space-y-4">
          <div className="flex items-center gap-3">
            <span className="font-label-md text-label-md uppercase text-primary tracking-widest">
              Geneva Permanent Catalog
            </span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface">
                Curated Vessels
              </h1>
              <p className="font-body-md text-body-md text-on-surface-variant max-w-xl pt-2">
                Sculpted architectural silhouettes pressure-tested in our Swiss ateliers. Each piece is individually hallmarked and accompanied by its certificate of provenance.
              </p>
            </div>
            <span className="font-label-md text-label-md uppercase text-on-surface-variant">
              Showing {filteredProducts.length} of {PRODUCTS.length} Masterworks
            </span>
          </div>
        </div>

        {/* Filter Controls Bar */}
        <div className="bg-surface-container-low p-6 border border-outline-variant/15 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            {/* Search Input */}
            <div className="flex items-center gap-3 flex-1 max-w-md bg-surface-container px-4 py-2.5 border border-outline-variant/30 focus-within:border-primary">
              <span className="material-symbols-outlined text-[20px] text-primary">search</span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter by vessel name, alloy, or finish..."
                className="w-full bg-transparent border-none text-on-surface font-body-sm text-body-sm outline-none placeholder:text-on-surface-variant/50"
              />
              {searchQuery && (
                <button type="button" onClick={() => setSearchQuery("")} className="text-on-surface-variant hover:text-primary">
                  <span className="material-symbols-outlined text-[16px]">close</span>
                </button>
              )}
            </div>

            {/* Sorting Dropdown */}
            <div className="flex items-center gap-4 self-end lg:self-center">
              <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">Sort By</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-surface-container border border-outline-variant/30 text-on-surface font-label-md text-label-md uppercase px-4 py-2.5 outline-none focus:border-primary cursor-pointer"
              >
                <option value="featured">Featured Archive</option>
                <option value="price-low">Acquisition: Low to High</option>
                <option value="price-high">Acquisition: High to Low</option>
              </select>
            </div>
          </div>

          {/* Collection Pills */}
          <div className="space-y-3 pt-2 border-t border-outline-variant/15">
            <span className="font-label-sm text-[10px] uppercase text-primary tracking-widest block">
              Filter by Collection:
            </span>
            <div className="flex flex-wrap gap-2">
              {collections.map((col) => (
                <button
                  key={col}
                  onClick={() => setActiveCollection(col)}
                  className={`px-4 py-2 font-label-sm text-label-sm uppercase tracking-wider transition-all duration-300 ${
                    activeCollection === col
                      ? "bg-primary text-on-primary font-semibold"
                      : "bg-surface-container hover:bg-surface-container-high text-on-surface-variant border border-outline-variant/20"
                  }`}
                >
                  {col}
                </button>
              ))}
            </div>
          </div>

          {/* Material Pills */}
          <div className="space-y-3 pt-2 border-t border-outline-variant/15">
            <span className="font-label-sm text-[10px] uppercase text-primary tracking-widest block">
              Filter by Metallurgy &amp; Material:
            </span>
            <div className="flex flex-wrap gap-2">
              {materials.map((mat) => (
                <button
                  key={mat}
                  onClick={() => setActiveMaterial(mat)}
                  className={`px-4 py-1.5 font-label-sm text-label-sm uppercase tracking-wider transition-all duration-300 ${
                    activeMaterial === mat
                      ? "bg-secondary-container text-on-secondary-container font-semibold"
                      : "bg-surface-container hover:bg-surface-container-high text-on-surface-variant border border-outline-variant/20"
                  }`}
                >
                  {mat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-24 bg-surface-container-low border border-outline-variant/20 p-12 space-y-4">
            <span className="material-symbols-outlined text-[48px] text-primary/60">filter_none</span>
            <h3 className="font-headline-md text-headline-md text-on-surface">No Vessels Match Your Criteria</h3>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-md mx-auto">
              We could not find any vessels matching your selected filters. Reset parameters to view the complete archive.
            </p>
            <button
              onClick={() => {
                setActiveCollection("All");
                setActiveMaterial("All");
                setSearchQuery("");
              }}
              className="px-8 py-3 bg-primary text-on-primary font-label-md text-label-md uppercase tracking-wider hover:bg-primary-fixed transition-colors inline-block"
            >
              Reset Archive Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="group bg-surface-container-low hover:bg-surface-container transition-all duration-500 shadow-md hover:shadow-2xl flex flex-col justify-between overflow-hidden border border-outline-variant/15 hover:border-primary-container/40"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-surface-container-lowest">
                  <img
                    alt={product.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 cursor-pointer"
                    src={product.image}
                    onClick={() => navigate(`/product/${product.id}`)}
                  />
                  <div className="absolute top-5 left-5">
                    <span className="px-3 py-1 bg-secondary-container text-on-secondary-container font-label-sm text-label-sm uppercase">
                      {product.tag}
                    </span>
                  </div>
                  <button
                    aria-label="Toggle Wishlist"
                    className="absolute top-5 right-5 w-10 h-10 bg-surface-container-lowest/80 backdrop-blur-md flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors"
                    onClick={() => toggleWishlist(product.id)}
                    type="button"
                  >
                    <span className={`material-symbols-outlined text-[20px] ${isInWishlist(product.id) ? 'text-primary' : ''}`}>
                      favorite
                    </span>
                  </button>
                </div>

                <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1 min-w-0">
                        <span className="font-label-sm text-label-sm uppercase text-primary">
                          {product.subtitle}
                        </span>
                        <h3
                          className="font-headline-sm text-headline-sm text-on-surface truncate cursor-pointer hover:text-primary transition-colors"
                          onClick={() => navigate(`/product/${product.id}`)}
                        >
                          {product.name}
                        </h3>
                      </div>
                      <span className="font-title-md text-title-md text-primary whitespace-nowrap">
                        {formatPrice(product.price)}
                      </span>
                    </div>
                    <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2">
                      {product.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-outline-variant/15 space-y-3">
                    <div className="flex items-center justify-between text-on-surface-variant font-label-sm text-[11px] uppercase">
                      <span>{product.capacity}</span>
                      <span>{product.thermalRetention}</span>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        className="w-full py-2.5 bg-primary text-on-primary font-label-md text-label-md uppercase hover:bg-primary-fixed transition-colors text-center"
                        onClick={() => addToCart(product)}
                        type="button"
                      >
                        Quick Add
                      </button>
                      <Link
                        to={`/product/${product.id}`}
                        className="w-full py-2.5 border border-outline-variant/40 hover:border-primary text-on-surface font-label-md text-label-md uppercase transition-colors text-center"
                      >
                        Acquire
                      </Link>
                    </div>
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
