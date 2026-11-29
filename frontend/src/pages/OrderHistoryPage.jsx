import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';

export const OrderHistoryPage = () => {
  const { orders, formatPrice, addToCart, showToast } = useShop();
  const navigate = useNavigate();

  const handleReorder = (item) => {
    addToCart(item.product, item.capacity, 1, item.engraving);
    showToast(`Added ${item.product.name} to bag`);
    navigate('/cart');
  };

  return (
    <main className="w-full pt-20 bg-surface min-h-screen">
      <div className="w-full px-6 lg:px-margin py-12 space-y-12">
        {/* Header */}
        <div className="border-b border-outline-variant/20 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="font-label-md text-label-md uppercase text-primary tracking-widest">
              Private Archives
            </span>
            <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface">
              Order &amp; Acquisition History
            </h1>
            <p className="font-body-md text-body-md text-on-surface-variant pt-1">
              Historical ledger of handcrafted vessels, dispatch statuses, and certificate records.
            </p>
          </div>
          <Link
            to="/account"
            className="font-label-md text-label-md uppercase text-primary hover:underline flex items-center gap-1"
          >
            ← Back to Client Dossier
          </Link>
        </div>

        {orders.length === 0 ? (
          <div className="text-center py-24 bg-surface-container-low border border-outline-variant/20 p-12 space-y-4">
            <span className="material-symbols-outlined text-[48px] text-primary/50">inventory_2</span>
            <h2 className="font-headline-md text-headline-md text-on-surface">No Historical Orders on Record</h2>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-md mx-auto">
              Your confidential client ledger currently has no registered acquisition orders.
            </p>
            <Link
              to="/shop"
              className="inline-block px-8 py-3.5 bg-primary text-on-primary font-label-md text-label-md uppercase tracking-wider"
            >
              Explore Archive
            </Link>
          </div>
        ) : (
          <div className="space-y-8">
            {orders.map((order) => (
              <div
                key={order.id}
                className="bg-surface-container-low border border-outline-variant/20 shadow-xl overflow-hidden"
              >
                {/* Order Top Bar */}
                <div className="p-6 bg-surface-container border-b border-outline-variant/20 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-6">
                    <div>
                      <span className="font-label-sm text-[10px] uppercase text-on-surface-variant block">Order Serial</span>
                      <span className="font-headline-sm text-[16px] text-primary font-mono">{order.id}</span>
                    </div>
                    <div>
                      <span className="font-label-sm text-[10px] uppercase text-on-surface-variant block">Registered Date</span>
                      <span className="font-body-sm text-body-sm text-on-surface">{order.date}</span>
                    </div>
                    <div>
                      <span className="font-label-sm text-[10px] uppercase text-on-surface-variant block">Total Allocation</span>
                      <span className="font-headline-sm text-[16px] text-on-surface">{formatPrice(order.total)}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className={`px-3 py-1 font-label-sm text-[11px] uppercase tracking-wider ${
                      order.status === "Delivered"
                        ? "bg-secondary-container text-on-secondary-container"
                        : "bg-primary/20 text-primary border border-primary/30"
                    }`}>
                      {order.status}
                    </span>
                  </div>
                </div>

                {/* Dispatch Status Sub-banner */}
                <div className="px-6 py-3 bg-surface-container-high/60 border-b border-outline-variant/15 flex items-center justify-between text-body-sm">
                  <div className="flex items-center gap-2 text-on-surface-variant">
                    <span className="material-symbols-outlined text-primary text-[18px]">local_shipping</span>
                    <span className="font-body-sm text-[13px]">{order.statusDetail}</span>
                  </div>
                  <span className="font-label-sm text-[11px] text-on-surface-variant uppercase">
                    Certificate of Provenance: Included
                  </span>
                </div>

                {/* Items in Order */}
                <div className="divide-y divide-outline-variant/15 p-6 space-y-4">
                  {order.items?.map((item, idx) => (
                    <div key={idx} className="pt-4 first:pt-0 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <img
                          src={item.product?.image}
                          alt={item.product?.name}
                          className="w-16 h-16 object-cover bg-surface-container-lowest border border-outline-variant/30"
                        />
                        <div className="space-y-1">
                          <h4 className="font-headline-sm text-[16px] text-on-surface">{item.product?.name}</h4>
                          <p className="font-body-sm text-[12px] text-on-surface-variant">
                            {item.capacity} · Quantity: {item.quantity} · {formatPrice(item.price)}
                          </p>
                          {item.engraving && (
                            <p className="font-body-sm text-[11px] text-primary">
                              Bespoke Inscription: "{item.engraving.text}" ({item.engraving.font})
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-3 self-end sm:self-center">
                        <button
                          type="button"
                          onClick={() => handleReorder(item)}
                          className="px-4 py-2 border border-outline-variant/40 hover:border-primary text-on-surface font-label-sm text-label-sm uppercase transition-colors"
                        >
                          Reorder Vessel
                        </button>
                        <Link
                          to={`/product/${item.product?.id}`}
                          className="px-4 py-2 bg-surface-container text-on-surface hover:text-primary font-label-sm text-label-sm uppercase transition-colors"
                        >
                          Details
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
};
