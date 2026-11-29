import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PRODUCTS, COLLECTIONS } from '../../data/products';
import { useShop } from '../../context/ShopContext';

export const SearchModal = () => {
  const { isSearchOpen, setIsSearchOpen, formatPrice } = useShop();
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  if (!isSearchOpen) return null;

  const filteredProducts = PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.subtitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.material.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.collection.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSelectProduct = (productId) => {
    setIsSearchOpen(false);
    navigate(`/product/${productId}`);
  };

  const handleSelectCollection = (collectionId) => {
    setIsSearchOpen(false);
    navigate(`/collections`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 bg-surface-container-lowest/80 backdrop-blur-md animate-fade-in">
      <div
        className="w-full max-w-2xl bg-surface-container-high border border-primary-container/40 shadow-2xl p-6 space-y-6 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-4 border-b border-outline-variant/30">
          <div className="flex items-center gap-3 flex-1">
            <span className="material-symbols-outlined text-[24px] text-primary">search</span>
            <input
              type="text"
              autoFocus
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by vessel, material, finish, or collection..."
              className="w-full bg-transparent border-none text-on-surface font-title-md text-title-md outline-none placeholder:text-on-surface-variant/50"
            />
          </div>
          <button
            type="button"
            onClick={() => setIsSearchOpen(false)}
            className="text-on-surface-variant hover:text-primary transition-colors"
          >
            <span className="material-symbols-outlined text-[22px]">close</span>
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[60vh] overflow-y-auto space-y-4 pr-2">
          {searchTerm && filteredProducts.length === 0 ? (
            <div className="text-center py-10 space-y-2">
              <p className="font-headline-sm text-[18px] text-on-surface">No vessels matched your query</p>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Try searching for "Titanium", "Gold", "Crystal", or "Obsidian"
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Products Section */}
              <div>
                <span className="font-label-sm text-label-sm uppercase tracking-widest text-primary block mb-3">
                  Curated Vessels ({filteredProducts.length})
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {filteredProducts.map((p) => (
                    <div
                      key={p.id}
                      onClick={() => handleSelectProduct(p.id)}
                      className="group flex items-center gap-3 p-3 bg-surface-container-low hover:bg-surface-container cursor-pointer transition-colors border border-transparent hover:border-primary/30"
                    >
                      <img
                        src={p.image}
                        alt={p.name}
                        className="w-14 h-14 object-cover object-center bg-surface-container-lowest"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="font-headline-sm text-[14px] text-on-surface truncate group-hover:text-primary transition-colors">
                          {p.name}
                        </p>
                        <p className="font-label-sm text-[11px] text-on-surface-variant truncate">
                          {p.subtitle}
                        </p>
                        <p className="font-title-sm text-[13px] text-primary">
                          {formatPrice(p.price)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Collections Section */}
              <div>
                <span className="font-label-sm text-label-sm uppercase tracking-widest text-primary block mb-3">
                  Maison Collections
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {COLLECTIONS.map((c) => (
                    <div
                      key={c.id}
                      onClick={() => handleSelectCollection(c.id)}
                      className="p-3 bg-surface-container-low hover:bg-surface-container cursor-pointer transition-colors border border-transparent hover:border-primary/30 space-y-1"
                    >
                      <p className="font-headline-sm text-[14px] text-on-surface">{c.name}</p>
                      <p className="font-body-sm text-[12px] text-on-surface-variant line-clamp-1">{c.tagline}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="pt-2 border-t border-outline-variant/20 flex justify-between items-center text-on-surface-variant">
          <span className="font-label-sm text-[11px] uppercase tracking-wider">Press ESC to dismiss</span>
          <span className="font-label-sm text-[11px] text-primary uppercase">Geneva Archive</span>
        </div>
      </div>
    </div>
  );
};
