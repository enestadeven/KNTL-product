"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { maxQtyPerItem, menu } from "@/app/lib/config";
import type { MenuItem, ServiceType } from "@/app/lib/types";

const STORAGE_KEY = "kntl-cart-v1";

type StoredCart = {
  items: Record<string, number>;
  service: ServiceType;
  name: string;
  notes: string;
  address: string;
};

type CartContextValue = {
  items: Record<string, number>;
  lines: { item: MenuItem; qty: number }[];
  count: number;
  subtotal: number;
  service: ServiceType;
  name: string;
  notes: string;
  address: string;
  isOpen: boolean;
  add: (id: string) => void;
  increment: (id: string) => void;
  decrement: (id: string) => void;
  remove: (id: string) => void;
  clear: () => void;
  setService: (service: ServiceType) => void;
  setName: (name: string) => void;
  setNotes: (notes: string) => void;
  setAddress: (address: string) => void;
  openCart: () => void;
  closeCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

const menuById = new Map(menu.map((item) => [item.id, item]));

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Record<string, number>>({});
  const [service, setService] = useState<ServiceType>("takeaway");
  const [name, setName] = useState("");
  const [notes, setNotes] = useState("");
  const [address, setAddress] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const loaded = useRef(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw) as Partial<StoredCart>;
        if (saved.items && typeof saved.items === "object") {
          const clean: Record<string, number> = {};
          for (const [id, qty] of Object.entries(saved.items)) {
            if (menuById.has(id) && Number.isFinite(qty) && qty > 0) {
              clean[id] = Math.min(maxQtyPerItem, Math.floor(qty));
            }
          }
          setItems(clean);
        }
        if (saved.service) setService(saved.service);
        if (typeof saved.name === "string") setName(saved.name);
        if (typeof saved.notes === "string") setNotes(saved.notes);
        if (typeof saved.address === "string") setAddress(saved.address);
      }
    } catch {
      // localStorage bisa diblokir; abaikan dan mulai dengan keranjang kosong.
    } finally {
      loaded.current = true;
    }
  }, []);

  useEffect(() => {
    if (!loaded.current) return;
    try {
      const payload: StoredCart = { items, service, name, notes, address };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Abaikan jika penyimpanan penuh atau diblokir.
    }
  }, [items, service, name, notes, address]);

  useEffect(() => {
    if (!isOpen) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, [isOpen]);

  const add = useCallback((id: string) => {
    if (!menuById.has(id)) return;
    setItems((current) => ({
      ...current,
      [id]: Math.min(maxQtyPerItem, (current[id] ?? 0) + 1),
    }));
  }, []);

  const increment = useCallback((id: string) => {
    setItems((current) => ({
      ...current,
      [id]: Math.min(maxQtyPerItem, (current[id] ?? 0) + 1),
    }));
  }, []);

  const decrement = useCallback((id: string) => {
    setItems((current) => {
      const next = { ...current };
      const value = (next[id] ?? 0) - 1;
      if (value <= 0) {
        delete next[id];
      } else {
        next[id] = value;
      }
      return next;
    });
  }, []);

  const remove = useCallback((id: string) => {
    setItems((current) => {
      const next = { ...current };
      delete next[id];
      return next;
    });
  }, []);

  const clear = useCallback(() => setItems({}), []);

  const lines = useMemo(
    () =>
      Object.entries(items)
        .map(([id, qty]) => {
          const item = menuById.get(id);
          return item ? { item, qty } : null;
        })
        .filter((line): line is { item: MenuItem; qty: number } => line !== null),
    [items],
  );

  const count = useMemo(
    () => lines.reduce((total, line) => total + line.qty, 0),
    [lines],
  );

  const subtotal = useMemo(
    () => lines.reduce((total, line) => total + line.item.price * line.qty, 0),
    [lines],
  );

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const value: CartContextValue = {
    items,
    lines,
    count,
    subtotal,
    service,
    name,
    notes,
    address,
    isOpen,
    add,
    increment,
    decrement,
    remove,
    clear,
    setService,
    setName,
    setNotes,
    setAddress,
    openCart,
    closeCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart harus dipakai di dalam CartProvider");
  }
  return context;
}
