import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';

export const LoginPage = () => {
  const { user, loginUser, registerUser } = useShop();
  const navigate = useNavigate();

  const [isRegisterTab, setIsRegisterTab] = useState(false);
  const [email, setEmail] = useState("aarav.mehta@private.ch");
  const [password, setPassword] = useState("••••••••••••");
  const [name, setName] = useState("Aarav Mehta");
  const [phone, setPhone] = useState("+41 79 400 8822");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isRegisterTab) {
      registerUser({ name, email, phone });
    } else {
      loginUser(email, password);
    }
    navigate('/account');
  };

  const handleFillDemo = () => {
    setEmail("aarav.mehta@private.ch");
    setPassword("RoyalGold2026!");
    setName("Aarav Mehta");
    setPhone("+41 79 400 8822");
  };

  return (
    <main className="w-full pt-20 bg-surface min-h-screen flex items-center justify-center py-16">
      <div className="w-full max-w-lg px-6">
        <div className="bg-surface-container-low border border-primary-container/30 p-8 sm:p-10 shadow-2xl space-y-8">
          {/* Header */}
          <div className="text-center space-y-2">
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-primary">
              Maison AUREVIA
            </span>
            <h1 className="font-display-lg text-[32px] sm:text-[36px] text-on-surface">
              {isRegisterTab ? "Request Atelier Membership" : "Enter the Maison"}
            </h1>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Access your private client dossier, personal engravings, and reserved drops.
            </p>
          </div>

          {/* Tab Switcher */}
          <div className="grid grid-cols-2 border-b border-outline-variant/30 text-center font-label-md text-label-md uppercase tracking-wider">
            <button
              type="button"
              onClick={() => setIsRegisterTab(false)}
              className={`pb-3 transition-colors ${
                !isRegisterTab
                  ? "border-b-2 border-primary text-primary font-semibold"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => setIsRegisterTab(true)}
              className={`pb-3 transition-colors ${
                isRegisterTab
                  ? "border-b-2 border-primary text-primary font-semibold"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              Register
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {isRegisterTab && (
              <div className="space-y-1">
                <label className="font-label-sm text-[11px] uppercase text-on-surface-variant">Full Legal Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Aarav Mehta"
                  className="w-full bg-surface-container border border-outline-variant/40 px-4 py-3 text-on-surface font-body-sm text-body-sm outline-none focus:border-primary"
                />
              </div>
            )}

            <div className="space-y-1">
              <label className="font-label-sm text-[11px] uppercase text-on-surface-variant">Private Client Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="client@private.ch"
                className="w-full bg-surface-container border border-outline-variant/40 px-4 py-3 text-on-surface font-body-sm text-body-sm outline-none focus:border-primary"
              />
            </div>

            {isRegisterTab && (
              <div className="space-y-1">
                <label className="font-label-sm text-[11px] uppercase text-on-surface-variant">VIP Phone Number</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+41 79 400 8822"
                  className="w-full bg-surface-container border border-outline-variant/40 px-4 py-3 text-on-surface font-body-sm text-body-sm outline-none focus:border-primary"
                />
              </div>
            )}

            <div className="space-y-1">
              <div className="flex justify-between items-center">
                <label className="font-label-sm text-[11px] uppercase text-on-surface-variant">Passphrase</label>
                {!isRegisterTab && (
                  <span className="font-label-sm text-[10px] text-primary/80 uppercase hover:underline cursor-pointer">
                    Forgot Passphrase?
                  </span>
                )}
              </div>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-surface-container border border-outline-variant/40 px-4 py-3 text-on-surface font-body-sm text-body-sm outline-none focus:border-primary"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-primary text-on-primary font-label-lg text-label-lg uppercase tracking-wider hover:bg-primary-fixed transition-colors shadow-xl"
            >
              {isRegisterTab ? "Submit Membership Application" : "Access Private Salon"}
            </button>
          </form>

          {/* Demo Helper Box */}
          <div className="p-4 bg-surface-container border border-primary/20 space-y-2 text-left">
            <div className="flex items-center justify-between">
              <span className="font-label-sm text-[10px] uppercase text-primary">Demo Client Credentials</span>
              <button
                type="button"
                onClick={handleFillDemo}
                className="font-label-sm text-[10px] text-primary uppercase underline hover:text-primary-fixed"
              >
                Auto-fill
              </button>
            </div>
            <p className="font-body-sm text-[11px] text-on-surface-variant">
              Email: <span className="text-on-surface font-mono">aarav.mehta@private.ch</span>
              <br />
              Tier: <span className="text-primary font-mono">Privilège Or</span>
            </p>
          </div>

          <div className="text-center font-label-sm text-[11px] text-on-surface-variant/70 uppercase tracking-wider">
            Protected by 256-bit Swiss Banking Privacy Protocols
          </div>
        </div>
      </div>
    </main>
  );
};
