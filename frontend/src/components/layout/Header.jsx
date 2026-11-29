import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useShop } from '../../context/ShopContext';
import { BRAND_ASSETS } from '../../data/products';

export const Header = () => {
  const { cart, wishlist, user, setIsSearchOpen, logoutUser } = useShop();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const navigate = useNavigate();

  const totalCartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const wishlistCount = wishlist.length;

  const navLinks = [
    { label: "Home", path: "/" },
    { label: "Shop All", path: "/shop" },
    { label: "Collections", path: "/collections" },
    { label: "Engraving", path: "/engraving" },
    { label: "Our Story", path: "/our-story" },
    { label: "Contact", path: "/contact" }
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-surface-container-lowest/85 backdrop-blur-xl border-b border-primary-container/25 transition-all">
        <div className="h-20 w-full px-6 lg:px-margin flex items-center justify-between">
          {/* Mobile Menu & Logo */}
          <div className="flex items-center gap-4">
            <button
              aria-label="Open Menu"
              className="lg:hidden text-on-surface-variant hover:text-primary transition-colors focus:outline-none"
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <span className="material-symbols-outlined text-[24px]">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>

            <Link to="/" className="flex items-center gap-3 group">
              <img
                alt="AUREVIA Crest Logo"
                className="h-8 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                src={BRAND_ASSETS.logo}
              />
              <span className="font-headline-sm text-headline-sm tracking-[0.18em] uppercase text-on-surface">
                AUREVIA
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `font-label-md text-label-md uppercase tracking-[0.12em] transition-colors ${
                    isActive
                      ? "text-primary border-b border-primary pb-1"
                      : "text-on-surface-variant hover:text-on-surface"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Action Icons */}
          <div className="flex items-center gap-5">
            {/* Search Trigger */}
            <button
              aria-label="Search"
              className="text-on-surface-variant hover:text-primary transition-colors focus:outline-none"
              type="button"
              onClick={() => setIsSearchOpen(true)}
              title="Search vessels and collections"
            >
              <span className="material-symbols-outlined text-[20px]">search</span>
            </button>

            {/* Wishlist Link */}
            <Link
              to="/wishlist"
              aria-label="Wishlist"
              className="relative text-on-surface-variant hover:text-primary transition-colors"
              title="Private Curation"
            >
              <span className="material-symbols-outlined text-[20px]">favorite</span>
              {wishlistCount > 0 && (
                <span className="absolute -top-1.5 -right-2 min-w-[16px] h-4 px-1 rounded-full bg-primary-container text-on-primary-container font-label-sm text-label-sm flex items-center justify-center font-medium">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Cart Link */}
            <Link
              to="/cart"
              aria-label="Shopping Cart"
              className="relative text-on-surface-variant hover:text-primary transition-colors"
              title="Acquisition Bag"
            >
              <span className="material-symbols-outlined text-[20px]">shopping_bag</span>
              {totalCartCount > 0 && (
                <span className="absolute -top-1.5 -right-2 min-w-[16px] h-4 px-1 rounded-full bg-primary-container text-on-primary-container font-label-sm text-label-sm flex items-center justify-center font-medium">
                  {totalCartCount}
                </span>
              )}
            </Link>

            {/* User Account / Profile Dropdown */}
            <div className="relative">
              <button
                type="button"
                aria-label="Account Menu"
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                className="w-8 h-8 rounded-full bg-primary hover:bg-primary-fixed flex items-center justify-center transition-transform hover:scale-105 focus:outline-none"
                title={user ? `${user.name} (${user.tier})` : "Enter the Maison"}
              >
                <span className="material-symbols-outlined text-on-primary text-[18px]">person</span>
              </button>

              {userDropdownOpen && (
                <div
                  className="absolute right-0 mt-3 w-64 bg-surface-container-high/95 backdrop-blur-xl border border-primary-container/30 shadow-2xl z-50 animate-fade-in p-4 text-left"
                  onMouseLeave={() => setUserDropdownOpen(false)}
                >
                  {user ? (
                    <div>
                      <div className="border-b border-outline-variant/30 pb-3 mb-3">
                        <p className="font-label-sm text-label-sm uppercase text-primary tracking-widest">
                          {user.tier}
                        </p>
                        <p className="font-headline-sm text-[16px] text-on-surface font-medium truncate">
                          {user.name}
                        </p>
                        <p className="font-body-sm text-body-sm text-on-surface-variant truncate">
                          {user.email}
                        </p>
                      </div>

                      <div className="space-y-1">
                        <Link
                          to="/account"
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center gap-3 px-3 py-2 text-on-surface-variant hover:text-primary hover:bg-surface-container font-label-md text-label-md uppercase transition-colors"
                        >
                          <span className="material-symbols-outlined text-[18px]">badge</span>
                          Client Dossier
                        </Link>
                        <Link
                          to="/orders"
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center gap-3 px-3 py-2 text-on-surface-variant hover:text-primary hover:bg-surface-container font-label-md text-label-md uppercase transition-colors"
                        >
                          <span className="material-symbols-outlined text-[18px]">inventory_2</span>
                          Order History
                        </Link>
                        <button
                          type="button"
                          onClick={() => {
                            logoutUser();
                            setUserDropdownOpen(false);
                            navigate('/');
                          }}
                          className="w-full flex items-center gap-3 px-3 py-2 text-error/90 hover:text-error hover:bg-surface-container font-label-md text-label-md uppercase transition-colors text-left"
                        >
                          <span className="material-symbols-outlined text-[18px]">logout</span>
                          Conclude Session
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <p className="font-body-sm text-body-sm text-on-surface-variant">
                        Access your private concierge, acquisitions, and engraving archives.
                      </p>
                      <Link
                        to="/login"
                        onClick={() => setUserDropdownOpen(false)}
                        className="block w-full text-center px-4 py-2.5 bg-primary text-on-primary font-label-md text-label-md uppercase hover:bg-primary-fixed transition-colors"
                      >
                        Sign In
                      </Link>
                      <Link
                        to="/register"
                        onClick={() => setUserDropdownOpen(false)}
                        className="block w-full text-center px-4 py-2 border border-primary-container/40 text-on-surface font-label-md text-label-md uppercase hover:border-primary transition-colors"
                      >
                        Request Membership
                      </Link>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-surface-container-lowest/98 border-b border-primary-container/30 px-6 py-6 animate-fade-in">
            <nav className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `font-label-lg text-label-lg uppercase tracking-wider py-1 transition-colors ${
                      isActive ? "text-primary font-semibold" : "text-on-surface-variant hover:text-on-surface"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <div className="pt-4 border-t border-outline-variant/30 flex flex-col space-y-3">
                <Link
                  to="/account"
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-label-md text-label-md uppercase text-on-surface-variant hover:text-primary flex items-center gap-2"
                >
                  <span className="material-symbols-outlined text-[18px]">account_circle</span>
                  Client Account
                </Link>
                <Link
                  to="/orders"
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-label-md text-label-md uppercase text-on-surface-variant hover:text-primary flex items-center gap-2"
                >
                  <span className="material-symbols-outlined text-[18px]">inventory_2</span>
                  Order History
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
};
