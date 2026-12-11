'use client';
import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { PRODUCTS } from './data';

const KEY = { cart: 'mashi.cart.v1', wish: 'mashi.wish.v1', orders: 'mashi.orders.v1', coupon: 'mashi.coupon.v1' };
const Ctx = createContext(null);

export { FREE_SHIP, money } from './money';
import { FREE_SHIP, money } from './money';
export const COUPONS = {
  MASHI10: { type: 'pct', value: 10, label: 'MASHI10 −10%' },
  WELCOME150: { type: 'fixed', value: 150, min: 1200, label: 'WELCOME150 −150 EGP' },
  FREESHIP: { type: 'ship', value: 0, label: 'FREESHIP' },
};

export const product = (slug) => PRODUCTS.find((p) => p.slug === slug);

export function priceOf(p) { return p.price; }

function read(key, fallback) {
  if (typeof window === 'undefined') return fallback;
  try { const v = JSON.parse(localStorage.getItem(key)); return v ?? fallback; } catch { return fallback; }
}
function write(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch {} }

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [wish, setWish] = useState([]);
  const [orders, setOrders] = useState([]);
  const [coupon, setCoupon] = useState(null);
  const [ready, setReady] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    setCart(read(KEY.cart, [])); setWish(read(KEY.wish, []));
    setOrders(read(KEY.orders, [])); setCoupon(read(KEY.coupon, null)); setReady(true);
  }, []);
  useEffect(() => { if (ready) write(KEY.cart, cart); }, [cart, ready]);
  useEffect(() => { if (ready) write(KEY.wish, wish); }, [wish, ready]);
  useEffect(() => { if (ready) write(KEY.orders, orders); }, [orders, ready]);
  useEffect(() => { if (ready) write(KEY.coupon, coupon); }, [coupon, ready]);

  const add = (slug, size, qty = 1) => setCart((c) => {
    const i = c.findIndex((l) => l.slug === slug && l.size === size);
    if (i > -1) { const next = [...c]; next[i] = { ...next[i], qty: Math.min(next[i].qty + qty, 9) }; return next; }
    return [...c, { slug, size, qty }];
  });
  const setQty = (slug, size, qty) => setCart((c) =>
    qty <= 0 ? c.filter((l) => !(l.slug === slug && l.size === size))
      : c.map((l) => (l.slug === slug && l.size === size ? { ...l, qty: Math.min(qty, 9) } : l)));
  const remove = (slug, size) => setCart((c) => c.filter((l) => !(l.slug === slug && l.size === size)));
  const clear = () => { setCart([]); setCoupon(null); };
  const toggleWish = (slug) => setWish((w) => (w.includes(slug) ? w.filter((s) => s !== slug) : [...w, slug]));

  const lines = useMemo(() => cart.map((l) => ({ ...l, p: product(l.slug) })).filter((l) => l.p), [cart]);
  const count = lines.reduce((n, l) => n + l.qty, 0);
  const subtotal = lines.reduce((n, l) => n + l.p.price * l.qty, 0);
  const discount = useMemo(() => {
    if (!coupon) return 0;
    const c = COUPONS[coupon];
    if (!c) return 0;
    if (c.type === 'pct') return Math.round(subtotal * c.value / 100);
    if (c.type === 'fixed') return subtotal >= (c.min || 0) ? c.value : 0;
    return 0;
  }, [coupon, subtotal]);
  const shipFree = subtotal >= FREE_SHIP || (coupon && COUPONS[coupon]?.type === 'ship');
  const applyCoupon = (code) => {
    const k = (code || '').trim().toUpperCase();
    const c = COUPONS[k];
    if (!c || (c.min && subtotal < c.min)) return false;
    setCoupon(k); return true;
  };

  const placeOrder = (info) => {
    const ref = 'MSH-' + Math.random().toString(36).slice(2, 8).toUpperCase();
    const order = { ref, at: new Date().toISOString(), ...info, lines: lines.map((l) => ({ slug: l.slug, size: l.size, qty: l.qty, price: l.p.price })), subtotal, discount, total: Math.max(0, subtotal - discount) + (info.shipping || 0) };
    setOrders((o) => [order, ...o]); setCart([]); setCoupon(null);
    return order;
  };

  // lightweight toast for quick-add feedback
  const notify = (text) => { setToast(text); };
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  return <Ctx.Provider value={{ ready, cart: lines, count, subtotal, discount, shipFree, coupon, applyCoupon, add, setQty, remove, clear, wish, toggleWish, orders, placeOrder, cartOpen, setCartOpen, toast, notify }}>{children}</Ctx.Provider>;
}

export function useStore() { return useContext(Ctx); }
