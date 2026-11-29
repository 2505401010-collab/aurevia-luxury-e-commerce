import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';

export const AccountPage = () => {
  const { user, orders, logoutUser, showToast } = useShop();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("profile");
  const [addresses, setAddresses] = useState(user?.addresses || []);
  const [showAddAddress, setShowAddAddress] = useState(false);
  const [newAddress, setNewAddress] = useState({
    title: "",
    name: user?.name || "",
    street: "",
    city: "",
    postalCode: "",
    country: ""
  });

  if (!user) {
    return (
      <main className="w-full pt-20 bg-surface min-h-screen flex items-center justify-center py-16">
        <div className="text-center space-y-4 max-w-md px-6">
          <span className="material-symbols-outlined text-[48px] text-primary">lock</span>
          <h2 className="font-headline-md text-headline-md text-on-surface">Private Salon Access Required</h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Please sign in to access your confidential dossier, saved residences, and bespoke archives.
          </p>
          <Link
            to="/login"
            className="inline-block px-8 py-3.5 bg-primary text-on-primary font-label-md text-label-md uppercase tracking-wider hover:bg-primary-fixed transition-colors"
          >
            Enter the Maison
          </Link>
        </div>
      </main>
    );
  }

  const handleAddAddress = (e) => {
    e.preventDefault();
    if (!newAddress.title || !newAddress.street || !newAddress.city) return;
    const added = { ...newAddress, id: "addr-" + Date.now(), isDefault: false };
    setAddresses(prev => [...prev, added]);
    setShowAddAddress(false);
    setNewAddress({ title: "", name: user.name, street: "", city: "", postalCode: "", country: "" });
    showToast("Residence profile added to Client Dossier");
  };

  return (
    <main className="w-full pt-20 bg-surface min-h-screen">
      <div className="w-full px-6 lg:px-margin py-12 space-y-12">
        {/* Header Banner */}
        <div className="p-8 bg-surface-container-low border border-primary-container/30 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-2xl">
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-on-primary font-headline-md text-[24px]">
              {user.name.charAt(0)}
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-3">
                <span className="px-2.5 py-0.5 bg-secondary-container text-on-secondary-container font-label-sm text-[10px] uppercase">
                  {user.tier}
                </span>
                <span className="font-label-sm text-[11px] text-primary uppercase">
                  Member Since {user.memberSince}
                </span>
              </div>
              <h1 className="font-headline-lg text-[28px] md:text-[34px] text-on-surface">
                {user.name}
              </h1>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Dossier Serial: <span className="font-mono text-primary">{user.membershipNo}</span> · {user.email}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/orders"
              className="px-5 py-2.5 bg-surface-container border border-outline-variant/30 text-on-surface font-label-md text-label-md uppercase hover:border-primary transition-colors"
            >
              Order History ({orders.length})
            </Link>
            <button
              type="button"
              onClick={() => {
                logoutUser();
                navigate('/');
              }}
              className="px-5 py-2.5 border border-error/40 text-error hover:bg-error/10 font-label-md text-label-md uppercase transition-colors"
            >
              Sign Out
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-outline-variant/20 gap-8">
          <button
            onClick={() => setActiveTab("profile")}
            className={`pb-3 font-label-md text-label-md uppercase tracking-wider transition-colors ${
              activeTab === "profile"
                ? "border-b-2 border-primary text-primary font-semibold"
                : "text-on-surface-variant hover:text-on-surface"
            }`}
          >
            Client Profile
          </button>
          <button
            onClick={() => setActiveTab("addresses")}
            className={`pb-3 font-label-md text-label-md uppercase tracking-wider transition-colors ${
              activeTab === "addresses"
                ? "border-b-2 border-primary text-primary font-semibold"
                : "text-on-surface-variant hover:text-on-surface"
            }`}
          >
            Saved Residences ({addresses.length})
          </button>
          <button
            onClick={() => setActiveTab("privileges")}
            className={`pb-3 font-label-md text-label-md uppercase tracking-wider transition-colors ${
              activeTab === "privileges"
                ? "border-b-2 border-primary text-primary font-semibold"
                : "text-on-surface-variant hover:text-on-surface"
            }`}
          >
            Maison Privileges
          </button>
        </div>

        {/* Tab 1: Profile */}
        {activeTab === "profile" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
            <div className="p-8 bg-surface-container-low border border-outline-variant/20 space-y-6">
              <h2 className="font-headline-sm text-headline-sm text-on-surface border-b border-outline-variant/20 pb-3">
                Confidential Client Record
              </h2>
              <div className="space-y-4 font-body-sm text-body-sm">
                <div className="flex justify-between py-2 border-b border-outline-variant/15">
                  <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">Full Legal Name</span>
                  <span className="text-on-surface font-medium">{user.name}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-outline-variant/15">
                  <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">Client Email</span>
                  <span className="text-on-surface">{user.email}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-outline-variant/15">
                  <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">VIP Phone</span>
                  <span className="text-on-surface">{user.phone}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-outline-variant/15">
                  <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">Membership Tier</span>
                  <span className="text-primary font-medium">{user.tier}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-outline-variant/15">
                  <span className="font-label-sm text-label-sm uppercase text-on-surface-variant">Registry Hub</span>
                  <span className="text-on-surface">Geneva Private Bank District</span>
                </div>
              </div>
            </div>

            <div className="p-8 bg-surface-container-low border border-outline-variant/20 space-y-6">
              <h2 className="font-headline-sm text-headline-sm text-on-surface border-b border-outline-variant/20 pb-3">
                Assigned Private Concierge
              </h2>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-surface-container border border-primary/30 flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined text-[24px]">support_agent</span>
                  </div>
                  <div>
                    <p className="font-headline-sm text-[16px] text-on-surface">Jean-Luc Moreau</p>
                    <p className="font-body-sm text-[12px] text-on-surface-variant">Senior Atelier Concierge · Geneva Hub</p>
                  </div>
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                  Your dedicated concierge is on standby for custom monogram commissions, diplomatic courier dispatch, and private salon appointments in Geneva, Paris, Dubai, or Mumbai.
                </p>
                <div className="pt-2">
                  <Link
                    to="/contact"
                    className="inline-block px-6 py-2.5 bg-primary text-on-primary font-label-md text-label-md uppercase tracking-wider hover:bg-primary-fixed transition-colors"
                  >
                    Initiate Private Chat
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Saved Residences */}
        {activeTab === "addresses" && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="font-headline-sm text-headline-sm text-on-surface">
                Registered Residences &amp; Estates
              </h2>
              <button
                type="button"
                onClick={() => setShowAddAddress(!showAddAddress)}
                className="px-5 py-2 bg-primary text-on-primary font-label-md text-label-md uppercase tracking-wider hover:bg-primary-fixed transition-colors"
              >
                + Register New Residence
              </button>
            </div>

            {showAddAddress && (
              <form onSubmit={handleAddAddress} className="p-6 bg-surface-container border border-primary-container/40 space-y-4 max-w-xl animate-fade-in">
                <h3 className="font-headline-sm text-[16px] text-on-surface">Register New Estate</h3>
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    placeholder="Estate / Nickname (e.g. Zurich Chalet)"
                    value={newAddress.title}
                    onChange={(e) => setNewAddress({ ...newAddress, title: e.target.value })}
                    className="col-span-2 bg-surface-container-low border border-outline-variant/40 px-3 py-2 text-on-surface font-body-sm text-body-sm outline-none focus:border-primary"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Street Address"
                    value={newAddress.street}
                    onChange={(e) => setNewAddress({ ...newAddress, street: e.target.value })}
                    className="col-span-2 bg-surface-container-low border border-outline-variant/40 px-3 py-2 text-on-surface font-body-sm text-body-sm outline-none focus:border-primary"
                  />
                  <input
                    type="text"
                    required
                    placeholder="City"
                    value={newAddress.city}
                    onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
                    className="bg-surface-container-low border border-outline-variant/40 px-3 py-2 text-on-surface font-body-sm text-body-sm outline-none focus:border-primary"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Postal Code"
                    value={newAddress.postalCode}
                    onChange={(e) => setNewAddress({ ...newAddress, postalCode: e.target.value })}
                    className="bg-surface-container-low border border-outline-variant/40 px-3 py-2 text-on-surface font-body-sm text-body-sm outline-none focus:border-primary"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Country"
                    value={newAddress.country}
                    onChange={(e) => setNewAddress({ ...newAddress, country: e.target.value })}
                    className="col-span-2 bg-surface-container-low border border-outline-variant/40 px-3 py-2 text-on-surface font-body-sm text-body-sm outline-none focus:border-primary"
                  />
                </div>
                <div className="flex gap-2">
                  <button type="submit" className="px-5 py-2 bg-primary text-on-primary font-label-sm uppercase">Save Residence</button>
                  <button type="button" onClick={() => setShowAddAddress(false)} className="px-4 py-2 border border-outline-variant/30 text-on-surface font-label-sm uppercase">Cancel</button>
                </div>
              </form>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {addresses.map((addr) => (
                <div key={addr.id} className="p-6 bg-surface-container-low border border-outline-variant/20 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="font-headline-sm text-[16px] text-on-surface">{addr.title}</span>
                    {addr.isDefault && (
                      <span className="px-2 py-0.5 bg-secondary-container text-on-secondary-container font-label-sm text-[10px] uppercase">
                        Primary Residence
                      </span>
                    )}
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface">{addr.name}</p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">{addr.street}</p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    {addr.city} {addr.postalCode}, {addr.country}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Privileges */}
        {activeTab === "privileges" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-surface-container-low border border-primary/30 space-y-3">
              <span className="material-symbols-outlined text-[32px] text-primary">diamond</span>
              <h3 className="font-headline-sm text-[18px] text-on-surface">Complimentary Annual Re-Polishing</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Send your vessels back to our Geneva workshop once every 12 months for ultrasonic cleansing, 24k gold re-buffing, and seal rejuvenation.
              </p>
            </div>

            <div className="p-6 bg-surface-container-low border border-primary/30 space-y-3">
              <span className="material-symbols-outlined text-[32px] text-primary">grade</span>
              <h3 className="font-headline-sm text-[18px] text-on-surface">Numbered Drop Priority Access</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Privilège Or members receive private allocations 72 hours prior to global public announcement for limited-run releases.
              </p>
            </div>

            <div className="p-6 bg-surface-container-low border border-primary/30 space-y-3">
              <span className="material-symbols-outlined text-[32px] text-primary">shield_person</span>
              <h3 className="font-headline-sm text-[18px] text-on-surface">Dedicated Concierge Escrow</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant">
                Enjoy white-glove courier delivery with post-inspection settlement at your private residence anywhere in the world.
              </p>
            </div>
          </div>
        )}
      </div>
    </main>
  );
};
