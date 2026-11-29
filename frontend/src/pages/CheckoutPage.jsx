import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';

export const CheckoutPage = () => {
  const {
    cart,
    cartSubtotal,
    discountAmount,
    shippingFee,
    cartTotal,
    formatPrice,
    placeOrder,
    user,
    appliedPromo
  } = useShop();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    salutation: 'Mr.',
    fullName: user?.name || 'Aarav Mehta',
    email: user?.email || 'aarav.mehta@private.ch',
    phone: user?.phone || '+41 79 400 8822',
    residence: 'Villa Elysium',
    address: '14 Walkeshwar Road, Malabar Hill',
    city: 'Mumbai',
    postalCode: '400006',
    country: 'India',
    specialInstructions: 'Hand deliver directly to private concierge with signature receipt.'
  });

  const [dispatchProtocol, setDispatchProtocol] = useState('White-Glove Courier');
  const [paymentMethod, setPaymentMethod] = useState('Amex / Centurion / Black Card');
  const [orderError, setOrderError] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderComplete, setOrderComplete] = useState(null);
  const [formErrors, setFormErrors] = useState({});

  const dispatchOptions = [
    {
      id: 'white-glove',
      name: 'White-Glove Courier',
      time: '2–3 Business Days',
      desc: 'Private armored handover directly to residence with verification',
      fee: 0
    },
    {
      id: 'armored',
      name: 'Secured Armored Express',
      time: 'Next Flight Out',
      desc: 'Direct bonded transit from Geneva / Zurich hub',
      fee: 2500
    },
    {
      id: 'diplomatic',
      name: 'Diplomatic Sealed Parcel',
      time: 'Scheduled Appointment',
      desc: 'Sealed diplomatic crate with tamper-evident wax seal',
      fee: 4000
    }
  ];

  const paymentOptions = [
    {
      id: 'card',
      name: 'Amex / Centurion / Black Card',
      desc: 'Zero-fee encrypted luxury gateway'
    },
    {
      id: 'upi',
      name: 'Ultra-High Net Worth UPI / Wire',
      desc: 'Direct Swiss bank clearance / RTGS'
    },
    {
      id: 'escrow',
      name: 'Geneva Concierge Escrow',
      desc: 'Settlement upon physical inspection at residence'
    }
  ];

  const selectedDispatch = dispatchOptions.find(d => d.name === dispatchProtocol) || dispatchOptions[0];
  const dispatchFee = selectedDispatch.fee;
  const grandTotal = cartTotal + dispatchFee;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.fullName.trim()) errors.fullName = 'Full name is required';
    if (!formData.email.trim()) errors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) errors.email = 'Please enter a valid email';
    if (!formData.phone.trim()) errors.phone = 'Phone is required';
    if (!formData.address.trim()) errors.address = 'Address is required';
    if (!formData.city.trim()) errors.city = 'City is required';
    if (!formData.postalCode.trim()) errors.postalCode = 'Postal code is required';
    if (!formData.country.trim()) errors.country = 'Country is required';
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // FIX: handleSubmitOrder is async so it can properly await placeOrder
  const handleSubmitOrder = async (e) => {
    e.preventDefault();
    if (isProcessing) return;
    setOrderError('');
    if (!validateForm()) { setOrderError('Please complete all required delivery details.'); return; }

    setIsProcessing(true);
    try {
      // Simulate a brief processing delay for luxury feel
      await new Promise(resolve => setTimeout(resolve, 1200));

      // FIX: await the async placeOrder to get the actual order object (not a Promise)
      const newOrder = await placeOrder({
        total: grandTotal,
        protocol: dispatchProtocol,
        shippingAddress: formData,
        paymentMethod
      });

      setOrderComplete(newOrder);
    } catch (err) {
      setOrderError(err.message || 'Unable to save order. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  // ── Order Confirmation Screen ──────────────────────────────────────────────
  if (orderComplete) {
    return (
      <main className="w-full pt-20 bg-surface min-h-screen">
        <div className="w-full max-w-3xl mx-auto px-6 py-16 space-y-8 text-center animate-fade-in">
          {/* Success Icon */}
          <div className="w-20 h-20 mx-auto rounded-full bg-primary/10 border-2 border-primary flex items-center justify-center text-primary">
            <span className="material-symbols-outlined text-[40px]">check</span>
          </div>

          {/* Title */}
          <div className="space-y-3">
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-primary">
              Acquisition Formally Registered
            </span>
            <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface">
              Order Confirmed · {orderComplete.id}
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl mx-auto">
              Thank you, {formData.salutation} {formData.fullName}. Your bespoke allocation has been entered into the Geneva dispatch registry.
            </p>
          </div>

          {/* Order Details */}
          <div className="p-8 bg-surface-container-low border border-primary-container/30 text-left space-y-6">
            {/* Items Summary */}
            {orderComplete.items && orderComplete.items.length > 0 && (
              <div className="space-y-3 pb-4 border-b border-outline-variant/20">
                <p className="font-label-sm text-[10px] uppercase text-on-surface-variant">Acquired Vessels</p>
                {orderComplete.items.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <img
                      src={item.product?.image}
                      alt={item.product?.name}
                      className="w-10 h-10 object-cover bg-surface-container-lowest flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-headline-sm text-[13px] text-on-surface truncate">{item.product?.name}</p>
                      <p className="font-body-sm text-[11px] text-on-surface-variant">
                        Qty: {item.quantity} · {item.capacity}
                      </p>
                    </div>
                    <span className="font-title-sm text-[13px] text-primary whitespace-nowrap">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <div className="flex justify-between items-center border-b border-outline-variant/20 pb-4">
              <div>
                <p className="font-label-sm text-[10px] uppercase text-on-surface-variant">Dispatch Protocol</p>
                <p className="font-headline-sm text-[16px] text-on-surface">{orderComplete.statusDetail}</p>
              </div>
              <div className="text-right">
                <p className="font-label-sm text-[10px] uppercase text-on-surface-variant">Total Settled</p>
                <p className="font-headline-sm text-headline-sm text-primary">{formatPrice(orderComplete.total)}</p>
              </div>
            </div>

            <div className="space-y-2 text-body-sm text-on-surface-variant">
              <p className="font-label-sm text-label-sm uppercase text-on-surface">Residence of Record:</p>
              <p className="text-on-surface">
                {formData.residence && `${formData.residence}, `}{formData.address}, {formData.city} {formData.postalCode}, {formData.country}
              </p>
              {formData.specialInstructions && (
                <p className="font-body-sm text-[12px] text-primary pt-1">
                  Special Instruction: &quot;{formData.specialInstructions}&quot;
                </p>
              )}
            </div>

            <div className="p-4 bg-surface-container border border-outline-variant/20 font-label-sm text-[11px] uppercase tracking-wider text-on-surface-variant text-center">
              [DEMO ORDER: No real currency was charged. This simulated order has been saved to your Client Dossier.]
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
            <Link
              to="/orders"
              className="px-8 py-3.5 bg-primary text-on-primary font-label-md text-label-md uppercase tracking-wider hover:bg-primary-fixed transition-colors text-center"
            >
              View in Client Dossier
            </Link>
            <Link
              to="/shop"
              className="px-8 py-3.5 border border-outline-variant/40 hover:border-primary text-on-surface font-label-md text-label-md uppercase tracking-wider transition-colors text-center"
            >
              Continue Acquisition
            </Link>
            <Link
              to="/"
              className="px-8 py-3.5 border border-outline-variant/40 hover:border-primary text-on-surface font-label-md text-label-md uppercase tracking-wider transition-colors text-center"
            >
              Return to Maison
            </Link>
          </div>
        </div>
      </main>
    );
  }

  // ── Empty Cart Guard ───────────────────────────────────────────────────────
  if (cart.length === 0) {
    return (
      <main className="w-full pt-20 bg-surface min-h-screen">
        <div className="w-full px-6 py-24 text-center space-y-6">
          <div className="w-16 h-16 mx-auto rounded-full bg-surface-container border border-outline-variant/30 flex items-center justify-center text-on-surface-variant">
            <span className="material-symbols-outlined text-[32px]">shopping_bag</span>
          </div>
          <h2 className="font-headline-md text-headline-md text-on-surface">Your Private Bag is Empty</h2>
          <p className="font-body-md text-on-surface-variant max-w-md mx-auto">
            Please select a vessel from the archive before proceeding to settlement.
          </p>
          <Link
            to="/shop"
            className="inline-block px-8 py-3.5 bg-primary text-on-primary font-label-md text-label-md uppercase tracking-wider hover:bg-primary-fixed transition-colors"
          >
            Browse Archive
          </Link>
        </div>
      </main>
    );
  }

  // ── Main Checkout Layout ───────────────────────────────────────────────────
  return (
    <main className="w-full pt-20 bg-surface min-h-screen">
      <div className="w-full max-w-screen-xl mx-auto px-6 lg:px-16 py-12">

        {/* Page Header */}
        <div className="border-b border-outline-variant/20 pb-8 mb-10 space-y-2">
          <span className="font-label-md text-label-md uppercase text-primary tracking-widest">
            Private Protocol
          </span>
          <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface">
            Private Acquisition Checkout
          </h1>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Please designate your private residence of record and select your privileged courier protocol.
          </p>
        </div>

        <form onSubmit={handleSubmitOrder} noValidate>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

            {/* ── LEFT COLUMN: Form Steps (7 cols) ─────────────────────────── */}
            <div className="lg:col-span-7 space-y-8">

              {/* Step 1: Shipping & Residence */}
              <div className="bg-surface-container-low border border-outline-variant/20 p-8 space-y-6">
                <div className="flex items-center gap-3 border-b border-outline-variant/20 pb-4">
                  <span className="w-7 h-7 rounded-full bg-primary text-on-primary font-label-md text-label-md flex items-center justify-center font-bold text-sm">
                    1
                  </span>
                  <h2 className="font-headline-sm text-headline-sm text-on-surface">
                    Shipping &amp; Residence of Record
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-6 gap-4">
                  {/* Salutation */}
                  <div className="sm:col-span-2 space-y-1">
                    <label className="font-label-sm text-[11px] uppercase text-on-surface-variant">
                      Salutation
                    </label>
                    <select
                      name="salutation"
                      value={formData.salutation}
                      onChange={handleInputChange}
                      className="w-full bg-surface-container border border-outline-variant/40 px-3 py-2.5 text-on-surface font-body-sm text-body-sm outline-none focus:border-primary transition-colors"
                    >
                      <option value="Mr.">Mr.</option>
                      <option value="Ms.">Ms.</option>
                      <option value="Mrs.">Mrs.</option>
                      <option value="Dr.">Dr.</option>
                      <option value="Lord">Lord</option>
                      <option value="Lady">Lady</option>
                      <option value="Excellency">His/Her Excellency</option>
                    </select>
                  </div>

                  {/* Full Name */}
                  <div className="sm:col-span-4 space-y-1">
                    <label className="font-label-sm text-[11px] uppercase text-on-surface-variant">
                      Full Legal Name <span className="text-primary">*</span>
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      className={`w-full bg-surface-container border px-3 py-2.5 text-on-surface font-body-sm text-body-sm outline-none transition-colors ${
                        formErrors.fullName ? 'border-error' : 'border-outline-variant/40 focus:border-primary'
                      }`}
                    />
                    {formErrors.fullName && (
                      <p className="text-error text-[11px]">{formErrors.fullName}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div className="sm:col-span-3 space-y-1">
                    <label className="font-label-sm text-[11px] uppercase text-on-surface-variant">
                      Private Email <span className="text-primary">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`w-full bg-surface-container border px-3 py-2.5 text-on-surface font-body-sm text-body-sm outline-none transition-colors ${
                        formErrors.email ? 'border-error' : 'border-outline-variant/40 focus:border-primary'
                      }`}
                    />
                    {formErrors.email && (
                      <p className="text-error text-[11px]">{formErrors.email}</p>
                    )}
                  </div>

                  {/* Phone */}
                  <div className="sm:col-span-3 space-y-1">
                    <label className="font-label-sm text-[11px] uppercase text-on-surface-variant">
                      VIP Direct Phone <span className="text-primary">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className={`w-full bg-surface-container border px-3 py-2.5 text-on-surface font-body-sm text-body-sm outline-none transition-colors ${
                        formErrors.phone ? 'border-error' : 'border-outline-variant/40 focus:border-primary'
                      }`}
                    />
                    {formErrors.phone && (
                      <p className="text-error text-[11px]">{formErrors.phone}</p>
                    )}
                  </div>

                  {/* Residence Name */}
                  <div className="sm:col-span-6 space-y-1">
                    <label className="font-label-sm text-[11px] uppercase text-on-surface-variant">
                      Residence / Estate Name
                    </label>
                    <input
                      type="text"
                      name="residence"
                      value={formData.residence}
                      onChange={handleInputChange}
                      placeholder="e.g. Villa Elysium / Penthouse 42"
                      className="w-full bg-surface-container border border-outline-variant/40 px-3 py-2.5 text-on-surface font-body-sm text-body-sm outline-none focus:border-primary transition-colors"
                    />
                  </div>

                  {/* Street Address */}
                  <div className="sm:col-span-6 space-y-1">
                    <label className="font-label-sm text-[11px] uppercase text-on-surface-variant">
                      Street Address <span className="text-primary">*</span>
                    </label>
                    <input
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      className={`w-full bg-surface-container border px-3 py-2.5 text-on-surface font-body-sm text-body-sm outline-none transition-colors ${
                        formErrors.address ? 'border-error' : 'border-outline-variant/40 focus:border-primary'
                      }`}
                    />
                    {formErrors.address && (
                      <p className="text-error text-[11px]">{formErrors.address}</p>
                    )}
                  </div>

                  {/* City */}
                  <div className="sm:col-span-2 space-y-1">
                    <label className="font-label-sm text-[11px] uppercase text-on-surface-variant">
                      City <span className="text-primary">*</span>
                    </label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      className={`w-full bg-surface-container border px-3 py-2.5 text-on-surface font-body-sm text-body-sm outline-none transition-colors ${
                        formErrors.city ? 'border-error' : 'border-outline-variant/40 focus:border-primary'
                      }`}
                    />
                    {formErrors.city && (
                      <p className="text-error text-[11px]">{formErrors.city}</p>
                    )}
                  </div>

                  {/* Postal Code */}
                  <div className="sm:col-span-2 space-y-1">
                    <label className="font-label-sm text-[11px] uppercase text-on-surface-variant">
                      Postal Code <span className="text-primary">*</span>
                    </label>
                    <input
                      type="text"
                      name="postalCode"
                      value={formData.postalCode}
                      onChange={handleInputChange}
                      className={`w-full bg-surface-container border px-3 py-2.5 text-on-surface font-body-sm text-body-sm outline-none transition-colors ${
                        formErrors.postalCode ? 'border-error' : 'border-outline-variant/40 focus:border-primary'
                      }`}
                    />
                    {formErrors.postalCode && (
                      <p className="text-error text-[11px]">{formErrors.postalCode}</p>
                    )}
                  </div>

                  {/* Country */}
                  <div className="sm:col-span-2 space-y-1">
                    <label className="font-label-sm text-[11px] uppercase text-on-surface-variant">
                      Country <span className="text-primary">*</span>
                    </label>
                    <input
                      type="text"
                      name="country"
                      value={formData.country}
                      onChange={handleInputChange}
                      className={`w-full bg-surface-container border px-3 py-2.5 text-on-surface font-body-sm text-body-sm outline-none transition-colors ${
                        formErrors.country ? 'border-error' : 'border-outline-variant/40 focus:border-primary'
                      }`}
                    />
                    {formErrors.country && (
                      <p className="text-error text-[11px]">{formErrors.country}</p>
                    )}
                  </div>

                  {/* Special Instructions */}
                  <div className="sm:col-span-6 space-y-1">
                    <label className="font-label-sm text-[11px] uppercase text-on-surface-variant">
                      Special Delivery Instructions
                    </label>
                    <input
                      type="text"
                      name="specialInstructions"
                      value={formData.specialInstructions}
                      onChange={handleInputChange}
                      className="w-full bg-surface-container border border-outline-variant/40 px-3 py-2.5 text-on-surface font-body-sm text-body-sm outline-none focus:border-primary transition-colors"
                    />
                  </div>
                </div>
              </div>

              {/* Step 2: Dispatch Protocols */}
              <div className="bg-surface-container-low border border-outline-variant/20 p-8 space-y-6">
                <div className="flex items-center gap-3 border-b border-outline-variant/20 pb-4">
                  <span className="w-7 h-7 rounded-full bg-primary text-on-primary font-label-md text-label-md flex items-center justify-center font-bold text-sm">
                    2
                  </span>
                  <h2 className="font-headline-sm text-headline-sm text-on-surface">
                    Select Dispatch Protocol
                  </h2>
                </div>

                <div className="space-y-3">
                  {dispatchOptions.map((opt) => (
                    <label
                      key={opt.id}
                      className={`block p-4 border cursor-pointer transition-all ${
                        dispatchProtocol === opt.name
                          ? 'bg-surface-container border-primary'
                          : 'bg-surface-container-low border-outline-variant/20 hover:border-primary/40'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <input
                            type="radio"
                            name="dispatchProtocol"
                            checked={dispatchProtocol === opt.name}
                            onChange={() => setDispatchProtocol(opt.name)}
                            className="accent-primary"
                          />
                          <div>
                            <p className="font-headline-sm text-[15px] text-on-surface">{opt.name}</p>
                            <p className="font-body-sm text-[12px] text-on-surface-variant">{opt.desc}</p>
                          </div>
                        </div>
                        <div className="text-right flex-shrink-0 ml-4">
                          <span className="font-label-sm text-[11px] text-primary uppercase block">
                            {opt.fee === 0 ? 'Complimentary' : formatPrice(opt.fee)}
                          </span>
                          <span className="font-label-sm text-[10px] text-on-surface-variant">{opt.time}</span>
                        </div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Step 3: Settlement Method */}
              <div className="bg-surface-container-low border border-outline-variant/20 p-8 space-y-6">
                <div className="flex items-center gap-3 border-b border-outline-variant/20 pb-4">
                  <span className="w-7 h-7 rounded-full bg-primary text-on-primary font-label-md text-label-md flex items-center justify-center font-bold text-sm">
                    3
                  </span>
                  <h2 className="font-headline-sm text-headline-sm text-on-surface">
                    Settlement Method
                  </h2>
                </div>

                <div className="space-y-3">
                  {paymentOptions.map((pay) => (
                    <label
                      key={pay.id}
                      className={`block p-4 border cursor-pointer transition-all ${
                        paymentMethod === pay.name
                          ? 'bg-surface-container border-primary'
                          : 'bg-surface-container-low border-outline-variant/20 hover:border-primary/40'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="paymentMethod"
                          checked={paymentMethod === pay.name}
                          onChange={() => setPaymentMethod(pay.name)}
                          className="accent-primary"
                        />
                        <div>
                          <p className="font-headline-sm text-[15px] text-on-surface">{pay.name}</p>
                          <p className="font-body-sm text-[12px] text-on-surface-variant">{pay.desc}</p>
                        </div>
                      </div>
                    </label>
                  ))}
                </div>

                <div className="p-4 bg-surface-container border border-outline-variant/20 font-label-sm text-[11px] uppercase tracking-wider text-on-surface-variant text-center">
                  Demo Mode · No Real Payment Collected · All Transactions Simulated
                </div>
              </div>

              {/* Mobile-only: Confirm Acquisition Button */}
              <div className="hidden">
                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full py-5 bg-primary text-on-primary font-label-lg text-label-lg uppercase tracking-wider hover:bg-primary-fixed disabled:opacity-60 disabled:cursor-not-allowed transition-colors shadow-2xl flex items-center justify-center gap-2"
                >
                  {isProcessing ? (
                    <>
                      <span className="material-symbols-outlined text-[20px] animate-spin">progress_activity</span>
                      <span>Registering Allocation...</span>
                    </>
                  ) : (
                    <>
                      <span className="material-symbols-outlined text-[20px]">verified</span>
                      <span>Confirm Acquisition</span>
                    </>
                  )}
                </button>
                <p className="text-center font-label-sm text-[10px] text-on-surface-variant/60 uppercase mt-3">
                  Encrypted Geneva Escrow Protocol · Discretion Guaranteed
                </p>
              </div>

            </div>

            {/* ── RIGHT COLUMN: Order Summary (5 cols) ─────────────────────── */}
            <div className="lg:col-span-5">
              <div className="bg-surface-container-low border border-primary-container/40 p-8 space-y-6 shadow-2xl sticky top-28">

                {/* Summary Header */}
                <div className="border-b border-outline-variant/20 pb-4">
                  <span className="font-label-sm text-[10px] uppercase tracking-widest text-primary block mb-1">
                    Acquisition Review
                  </span>
                  <h2 className="font-headline-sm text-headline-sm text-on-surface">
                    Order Summary
                  </h2>
                  <p className="font-body-sm text-[12px] text-on-surface-variant mt-1">
                    {cart.length} {cart.length === 1 ? 'Vessel' : 'Vessels'} in your private bag
                  </p>
                </div>

                {/* Cart Items */}
                <div className="divide-y divide-outline-variant/20 max-h-72 overflow-y-auto pr-1 scrollbar-thin">
                  {cart.map((item) => (
                    <div key={item.id} className="py-3 flex items-start gap-3">
                      <div className="w-14 h-14 flex-shrink-0 bg-surface-container-lowest overflow-hidden">
                        <img
                          src={item.product?.image}
                          alt={item.product?.name}
                          className="w-full h-full object-cover"
                          onError={(e) => { e.target.style.display = 'none'; }}
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-headline-sm text-[13px] text-on-surface leading-tight">
                          {item.product?.name}
                        </p>
                        <p className="font-body-sm text-[11px] text-on-surface-variant mt-0.5">
                          {item.capacity} · Qty: {item.quantity}
                        </p>
                        {item.engraving && (
                          <p className="font-body-sm text-[10px] text-primary mt-0.5 truncate">
                            ✦ Engraved: &ldquo;{item.engraving.text}&rdquo;
                          </p>
                        )}
                      </div>
                      <span className="font-title-sm text-[13px] text-primary whitespace-nowrap flex-shrink-0">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Pricing Breakdown */}
                <div className="space-y-3 font-body-sm text-body-sm border-t border-outline-variant/20 pt-4">
                  <div className="flex justify-between text-on-surface-variant">
                    <span>Vessels Subtotal</span>
                    <span className="text-on-surface">{formatPrice(cartSubtotal)}</span>
                  </div>

                  {appliedPromo && (
                    <div className="flex justify-between text-primary">
                      <span>Privilege Courtesy ({appliedPromo.code})</span>
                      <span>−{formatPrice(discountAmount)}</span>
                    </div>
                  )}

                  <div className="flex justify-between text-on-surface-variant">
                    <span>Standard Delivery</span>
                    <span className={shippingFee === 0 ? 'text-primary' : 'text-on-surface'}>
                      {shippingFee === 0 ? 'Complimentary' : formatPrice(shippingFee)}
                    </span>
                  </div>

                  <div className="flex justify-between text-on-surface-variant">
                    <span>Dispatch: {selectedDispatch.name}</span>
                    <span className={dispatchFee === 0 ? 'text-primary' : 'text-on-surface'}>
                      {dispatchFee === 0 ? 'Complimentary' : formatPrice(dispatchFee)}
                    </span>
                  </div>

                  <div className="flex justify-between text-on-surface-variant">
                    <span>Geneva Presentation Coffret</span>
                    <span className="text-primary">Complimentary</span>
                  </div>
                </div>

                {/* Grand Total */}
                <div className="pt-4 border-t border-primary-container/40">
                  <div className="flex justify-between items-baseline">
                    <span className="font-label-lg text-label-lg uppercase text-on-surface">Total Allocation</span>
                    <span className="font-headline-md text-headline-md text-primary">
                      {formatPrice(grandTotal)}
                    </span>
                  </div>
                  {dispatchFee > 0 && (
                    <p className="font-body-sm text-[11px] text-on-surface-variant mt-1 text-right">
                      Incl. {formatPrice(dispatchFee)} {selectedDispatch.name} fee
                    </p>
                  )}
                </div>

                {orderError && <p role="alert" className="text-red-500 text-sm">{orderError}</p>}
                {/* Confirm Acquisition Button */}
                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full py-5 bg-primary text-on-primary font-label-lg text-label-lg uppercase tracking-wider hover:bg-primary-fixed disabled:opacity-60 disabled:cursor-not-allowed transition-all shadow-2xl flex items-center justify-center gap-2 group"
                >
                  {isProcessing ? (
                    <>
                      <span className="material-symbols-outlined text-[20px] animate-spin">
                        progress_activity
                      </span>
                      <span>Registering Allocation...</span>
                    </>
                  ) : (
                    <>
                      <span className="material-symbols-outlined text-[20px] group-hover:scale-110 transition-transform">
                        verified
                      </span>
                      <span>Confirm Acquisition</span>
                    </>
                  )}
                </button>

                <p className="text-center font-label-sm text-[10px] text-on-surface-variant/60 uppercase tracking-wider">
                  Encrypted Geneva Escrow Protocol · Discretion Guaranteed
                </p>

                {/* Trust Badges */}
                <div className="grid grid-cols-3 gap-2 pt-2 border-t border-outline-variant/20">
                  {[
                    { icon: 'lock', label: 'Encrypted' },
                    { icon: 'verified_user', label: 'Secure' },
                    { icon: 'local_shipping', label: 'White Glove' }
                  ].map(badge => (
                    <div key={badge.icon} className="flex flex-col items-center gap-1 text-on-surface-variant/60">
                      <span className="material-symbols-outlined text-[18px]">{badge.icon}</span>
                      <span className="font-label-sm text-[9px] uppercase tracking-wider">{badge.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </form>
      </div>
    </main>
  );
};
