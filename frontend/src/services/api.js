const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const getAuthHeaders = () => {
  const token = localStorage.getItem('aurevia_token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {})
  };
};

export const api = {
  // Health
  checkHealth: async () => {
    try {
      const res = await fetch(`${API_BASE}/health`);
      return await res.json();
    } catch (e) {
      return { status: 'offline' };
    }
  },

  // Products & Collections
  getProducts: async (params = {}) => {
    try {
      const query = new URLSearchParams(params).toString();
      const res = await fetch(`${API_BASE}/products${query ? `?${query}` : ''}`);
      if (!res.ok) throw new Error('Failed to fetch vessels');
      return await res.json();
    } catch (e) {
      console.warn('[AUREVIA API] Using local vessel catalog fallback:', e.message);
      return null;
    }
  },

  getProductById: async (id) => {
    try {
      const res = await fetch(`${API_BASE}/products/${id}`);
      if (!res.ok) throw new Error('Vessel not found');
      return await res.json();
    } catch (e) {
      return null;
    }
  },

  getCollections: async () => {
    try {
      const res = await fetch(`${API_BASE}/products/collections`);
      if (!res.ok) throw new Error('Failed to fetch collections');
      return await res.json();
    } catch (e) {
      return null;
    }
  },

  // Authentication
  login: async (email, password) => {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    if (data.token) {
      localStorage.setItem('aurevia_token', data.token);
    }
    return data;
  },

  register: async (userData) => {
    const res = await fetch(`${API_BASE}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    });
    const data = await res.json();
    if (data.token) {
      localStorage.setItem('aurevia_token', data.token);
    }
    return data;
  },

  getProfile: async () => {
    try {
      const res = await fetch(`${API_BASE}/auth/profile`, {
        headers: getAuthHeaders()
      });
      if (!res.ok) return null;
      return await res.json();
    } catch (e) {
      return null;
    }
  },

  // Cart
  getCart: async () => {
    try {
      const res = await fetch(`${API_BASE}/cart`, {
        headers: getAuthHeaders()
      });
      if (!res.ok) return null;
      return await res.json();
    } catch (e) {
      return null;
    }
  },

  addToCart: async (productId, capacity, quantity, engraving) => {
    try {
      const res = await fetch(`${API_BASE}/cart/add`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify({ productId, capacity, quantity, engraving })
      });
      return await res.json();
    } catch (e) {
      return null;
    }
  },

  // Orders
  createOrder: async (orderPayload) => {
    const res = await fetch(`${API_BASE}/orders`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(orderPayload)
    });
    const data = await res.json();
    if (!res.ok || !data.success) throw new Error(data.message || 'Order could not be saved.');
    return data;
  },

  getOrders: async () => {
    try {
      const res = await fetch(`${API_BASE}/orders`, {
        headers: getAuthHeaders()
      });
      if (!res.ok) return null;
      return await res.json();
    } catch (e) {
      return null;
    }
  },

  // Inquiries
  sendInquiry: async (inquiryData) => {
    const res = await fetch(`${API_BASE}/inquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(inquiryData)
    });
    return await res.json();
  },

  // Engraving Specs
  getEngravingSpecs: async () => {
    try {
      const res = await fetch(`${API_BASE}/engraving/specs`);
      if (!res.ok) return null;
      return await res.json();
    } catch (e) {
      return null;
    }
  }
};
