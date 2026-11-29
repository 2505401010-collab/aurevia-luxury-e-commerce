import React, { createContext, useContext, useState, useEffect } from 'react';
import { PRODUCTS } from '../data/products';
import { api } from '../services/api';

const ShopContext = createContext();

const INITIAL_USER = {
  name: "Aarav Mehta",
  email: "aarav.mehta@private.ch",
  phone: "+41 79 400 8822",
  tier: "Privilège Or",
  membershipNo: "AUR-8829-CH",
  memberSince: "2024",
  addresses: [
    {
      id: "addr-1",
      title: "Mumbai — Malabar Hill",
      name: "Aarav Mehta",
      street: "Villa Elysium, 14 Walkeshwar Road",
      city: "Mumbai",
      postalCode: "400006",
      country: "India",
      isDefault: true
    },
    {
      id: "addr-2",
      title: "Geneva — Rue du Rhône",
      name: "Aarav Mehta",
      street: "42 Rue du Rhône, Penthouse B",
      city: "Genève",
      postalCode: "1204",
      country: "Switzerland",
      isDefault: false
    }
  ]
};

const INITIAL_ORDERS = [
  {
    orderSerial: "AUR-92841",
    id: "AUR-92841",
    date: "18 November 2026",
    status: "In Dispatch Protocol",
    statusDetail: "Secured Diplomatic Courier transit · Zurich to Mumbai",
    total: 21998,
    items: [
      {
        product: PRODUCTS[4], // The Titanium Elite
        capacity: "850 ML",
        quantity: 1,
        price: 18499,
        engraving: { text: "A. MEHTA", font: "Cinzel Serif", placement: "Collar Ring" }
      },
      {
        product: PRODUCTS[0], // The Royal Noir
        capacity: "750 ML",
        quantity: 1,
        price: 8999,
        engraving: null
      }
    ]
  },
  {
    orderSerial: "AUR-81042",
    id: "AUR-81042",
    date: "04 October 2026",
    status: "Delivered",
    statusDetail: "White-Glove Handover at Residence · Geneva",
    total: 12999,
    items: [
      {
        product: PRODUCTS[1], // The Golden Legacy
        capacity: "750 ML",
        quantity: 1,
        price: 12999,
        engraving: { text: "GENEVA 2026", font: "Roman Classic", placement: "Base" }
      }
    ]
  }
];

export const ShopProvider = ({ children }) => {
  // Cart state persisted to localStorage
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('aurevia_cart');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return [
      {
        id: "item-init-1",
        productId: "royal-noir",
        product: PRODUCTS[0],
        capacity: "750 ML",
        quantity: 1,
        price: PRODUCTS[0].price,
        engraving: null
      }
    ];
  });

  // Wishlist state persisted to localStorage
  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem('aurevia_wishlist');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return ["crystal-royale", "titanium-elite"];
  });

  // User auth state
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('aurevia_user');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return INITIAL_USER;
  });

  // Order history
  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem('aurevia_orders');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return INITIAL_ORDERS;
  });

  const [backendStatus, setBackendStatus] = useState("checking");
  const [giftWrapping, setGiftWrapping] = useState(true);
  const [promoCode, setPromoCode] = useState("");
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [toasts, setToasts] = useState([]);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Check backend connectivity on mount
  useEffect(() => {
    const checkServer = async () => {
      const res = await api.checkHealth();
      if (res && res.status === 'ok') {
        setBackendStatus(res.database === 'connected' ? 'connected-atlas' : 'connected-in-memory');
      } else {
        setBackendStatus('offline-local');
      }
    };
    checkServer();
  }, []);

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem('aurevia_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('aurevia_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('aurevia_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('aurevia_orders', JSON.stringify(orders));
  }, [orders]);

  // Toast notification dispatcher
  const showToast = (message, type = "success") => {
    const id = Date.now() + Math.random().toString(36).substring(2, 6);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Cart operations
  const addToCart = (product, capacity = null, quantity = 1, engraving = null) => {
    const chosenCapacity = capacity || product.capacity;
    const engravingKey = engraving ? `${engraving.text}-${engraving.font}-${engraving.placement}` : 'none';
    const itemId = `${product.id}-${chosenCapacity}-${engravingKey}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.id === itemId);
      if (existing) {
        showToast(`Updated ${product.name} quantity to ${existing.quantity + quantity}`);
        return prev.map((item) =>
          item.id === itemId ? { ...item, quantity: item.quantity + quantity } : item
        );
      } else {
        showToast(`Acquired ${product.name} to your private bag`);
        return [
          ...prev,
          {
            id: itemId,
            productId: product.id,
            product,
            capacity: chosenCapacity,
            quantity,
            price: product.price + (engraving ? 1500 : 0),
            engraving
          }
        ];
      }
    });

    // Notify backend
    api.addToCart(product.id, chosenCapacity, quantity, engraving).catch(() => {});
  };

  const updateQuantity = (itemId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === itemId ? { ...item, quantity: newQuantity } : item))
    );
  };

  const removeFromCart = (itemId) => {
    const target = cart.find(i => i.id === itemId);
    setCart((prev) => prev.filter((item) => item.id !== itemId));
    if (target) {
      showToast(`Removed ${target.product.name} from bag`, "info");
    }
  };

  const clearCart = () => {
    setCart([]);
  };

  // Wishlist operations
  const toggleWishlist = (productId) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      const product = PRODUCTS.find(p => p.id === productId);
      const name = product ? product.name : "Vessel";
      if (exists) {
        showToast(`Removed ${name} from your curation`, "info");
        return prev.filter((id) => id !== productId);
      } else {
        showToast(`Added ${name} to your private curation`);
        return [...prev, productId];
      }
    });
  };

  const isInWishlist = (productId) => wishlist.includes(productId);

  // Promo code validation
  const applyPromoCode = (code) => {
    const upper = (code || "").trim().toUpperCase();
    if (!upper) return false;
    if (upper === "ROYALGOLD" || upper === "AUREVIAVIP" || upper === "GENEVA2026") {
      setAppliedPromo({ code: upper, discountPercent: 10 });
      showToast(`Privilege code '${upper}' applied: 10% Maison courtesy`);
      return true;
    } else {
      showToast("Invalid or expired privilege allocation code", "error");
      return false;
    }
  };

  const removePromoCode = () => {
    setAppliedPromo(null);
    showToast("Privilege code removed", "info");
  };

  // User actions with Backend sync
  const loginUser = async (email, password) => {
    try {
      const res = await api.login(email, password);
      if (res && res.user) {
        setUser(res.user);
        showToast("Welcome to the Maison AUREVIA Atelier");
        return true;
      }
    } catch (e) {
      // Local fallback
    }

    setUser({
      name: email.split("@")[0].replace(/[\._]/g, " ").replace(/\b\w/g, c => c.toUpperCase()) || "Valued Client",
      email,
      phone: "+41 79 400 8822",
      tier: "Privilège Or",
      membershipNo: `AUR-${Math.floor(1000 + Math.random() * 9000)}-CH`,
      memberSince: "2026",
      addresses: INITIAL_USER.addresses
    });
    showToast("Welcome to the Maison AUREVIA Atelier");
    return true;
  };

  const registerUser = async ({ name, email, phone }) => {
    try {
      const res = await api.register({ name, email, phone, password: 'ClientPassword2026!' });
      if (res && res.user) {
        setUser(res.user);
        showToast("Atelier membership credentials established");
        return true;
      }
    } catch (e) {
      // Local fallback
    }

    setUser({
      name: name || "Valued Client",
      email,
      phone: phone || "+41 79 400 8822",
      tier: "Privilège Membre",
      membershipNo: `AUR-${Math.floor(1000 + Math.random() * 9000)}-CH`,
      memberSince: "2026",
      addresses: [
        {
          id: "addr-" + Date.now(),
          title: "Primary Residence",
          name,
          street: "Private Residence",
          city: "Paris",
          postalCode: "75001",
          country: "France",
          isDefault: true
        }
      ]
    });
    showToast("Atelier membership credentials established");
    return true;
  };

  const logoutUser = () => {
    localStorage.removeItem('aurevia_token');
    setUser(null);
    showToast("Session concluded with Maison AUREVIA", "info");
  };

  const placeOrder = async (orderData) => {
    const result = await api.createOrder({
      items: cart,
      total: orderData.total,
      shippingAddress: orderData.shippingAddress,
      dispatchProtocol: orderData.protocol,
      paymentMethod: orderData.paymentMethod
    });
    if (!result?.success || !result.order?._id || !result.persisted) {
      throw new Error(result?.message || 'Order was not saved. Please try again.');
    }
    const saved = result.order;
    const newOrder = {
      ...saved,
      id: saved.orderSerial,
      date: new Date(saved.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }),
      items: cart.map(item => ({ ...item }))
    };
    setOrders(prev => [newOrder, ...prev]);
    clearCart();
    return newOrder;
  };

  // Cart financial computations
  const cartSubtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const giftWrapFee = giftWrapping && cart.length > 0 ? 0 : 0;
  const discountAmount = appliedPromo ? Math.round((cartSubtotal * appliedPromo.discountPercent) / 100) : 0;
  const shippingFee = cartSubtotal >= 10000 || cartSubtotal === 0 ? 0 : 1500;
  const cartTotal = Math.max(0, cartSubtotal - discountAmount + shippingFee);

  const formatPrice = (num) => {
    return "₹" + Number(num || 0).toLocaleString('en-IN');
  };

  return (
    <ShopContext.Provider
      value={{
        cart,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        wishlist,
        toggleWishlist,
        isInWishlist,
        user,
        loginUser,
        registerUser,
        logoutUser,
        orders,
        placeOrder,
        giftWrapping,
        setGiftWrapping,
        promoCode,
        setPromoCode,
        appliedPromo,
        applyPromoCode,
        removePromoCode,
        cartSubtotal,
        giftWrapFee,
        discountAmount,
        shippingFee,
        cartTotal,
        formatPrice,
        toasts,
        showToast,
        removeToast,
        isSearchOpen,
        setIsSearchOpen,
        backendStatus
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error("useShop must be used within a ShopProvider");
  }
  return context;
};
