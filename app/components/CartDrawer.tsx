"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { useCart } from "@/app/context/CartContext";
import { serviceOptions } from "@/app/lib/config";
import { buildOrderMessage, formatRupiah, waLink } from "@/app/lib/format";
import {
  BagIcon,
  CloseIcon,
  MinusIcon,
  PlusIcon,
  WhatsAppIcon,
} from "./Icons";

export function CartDrawer() {
  const cart = useCart();
  const closeRef = useRef<HTMLButtonElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const addressRef = useRef<HTMLTextAreaElement>(null);
  const [nameError, setNameError] = useState(false);
  const [addressError, setAddressError] = useState(false);

  const { isOpen, closeCart } = cart;

  useEffect(() => {
    if (!isOpen) return;
    closeRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeCart();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen, closeCart]);

  const message = useMemo(
    () =>
      buildOrderMessage({
        lines: cart.lines,
        service: cart.service,
        name: cart.name,
        notes: cart.notes,
        address: cart.address,
        total: cart.subtotal,
      }),
    [cart.lines, cart.service, cart.name, cart.notes, cart.address, cart.subtotal],
  );

  if (!isOpen) return null;

  const handleCheckout = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const missingName = !cart.name.trim();
    const missingAddress = cart.service === "delivery" && !cart.address.trim();

    if (missingName) setNameError(true);
    if (missingAddress) setAddressError(true);

    if (missingName || missingAddress) {
      event.preventDefault();
      if (missingName) {
        nameRef.current?.focus();
      } else {
        addressRef.current?.focus();
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <button
        type="button"
        aria-label="Tutup keranjang"
        onClick={closeCart}
        className="absolute inset-0 cursor-default bg-ink/55 backdrop-blur-[2px]"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        className="relative flex h-full w-full max-w-md animate-[drawer-in_0.32s_cubic-bezier(0.22,1,0.36,1)] flex-col border-l-2 border-ink bg-paper shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-ink/15 px-5 py-4">
          <div>
            <p className="eyebrow">Checkout WhatsApp</p>
            <h2 id="cart-title" className="font-display text-2xl uppercase tracking-wide">
              Keranjang
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={closeCart}
            className="grid h-10 w-10 place-items-center rounded-full border border-ink/20 bg-cream text-ink transition hover:border-ink hover:bg-caramel/20"
            aria-label="Tutup keranjang"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        {cart.count === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <span className="grid h-20 w-20 place-items-center rounded-full border-2 border-ink bg-cream text-ink">
              <BagIcon className="h-9 w-9" />
            </span>
            <h3 className="mt-5 font-display text-2xl uppercase leading-none">
              Keranjang masih kosong
            </h3>
            <p className="mt-2 max-w-xs text-[12.5px] leading-relaxed text-muted">
              Pilih kopi dulu, nanti totalnya dihitung otomatis dan dikirim
              rapi ke WhatsApp Mas O.
            </p>
            <a href="#menu" onClick={closeCart} className="btn-dark mt-5">
              Lihat Menu &amp; Harga
            </a>
          </div>
        ) : (
          <>
            <div className="flex-1 space-y-6 overflow-y-auto px-5 py-5">
              <section aria-label="Item pesanan">
                <div className="flex items-center justify-between">
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
                    {cart.count} item
                  </p>
                  <button
                    type="button"
                    onClick={cart.clear}
                    className="text-[10px] font-semibold text-muted underline underline-offset-2 transition hover:text-caramel-deep"
                  >
                    Kosongkan
                  </button>
                </div>

                <ul className="mt-2 divide-y divide-ink/10">
                  {cart.lines.map(({ item, qty }) => (
                    <li key={item.id} className="flex gap-3 py-3">
                      <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-lg border border-ink/15 bg-paper-deep">
                        <Image
                          src={item.image}
                          alt=""
                          fill
                          sizes="64px"
                          className="object-cover"
                        />
                      </div>
                      <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-[12.5px] font-bold leading-snug text-ink">
                            {item.name}
                          </p>
                          <button
                            type="button"
                            onClick={() => cart.remove(item.id)}
                            className="text-muted transition hover:text-caramel-deep"
                            aria-label={`Hapus ${item.name} dari keranjang`}
                          >
                            <CloseIcon className="h-4 w-4" />
                          </button>
                        </div>
                        <p className="mt-0.5 text-[11px] text-muted">
                          {formatRupiah(item.price)}
                        </p>

                        <div className="mt-auto flex items-center justify-between gap-2 pt-2">
                          <div className="inline-flex items-center rounded-full border border-ink/25 bg-cream">
                            <button
                              type="button"
                              onClick={() => cart.decrement(item.id)}
                              className="grid h-7 w-7 place-items-center text-ink transition hover:text-caramel-deep"
                              aria-label={`Kurangi ${item.name}`}
                            >
                              <MinusIcon className="h-3.5 w-3.5" />
                            </button>
                            <span className="min-w-6 text-center text-[12px] font-bold">
                              {qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => cart.increment(item.id)}
                              className="grid h-7 w-7 place-items-center text-ink transition hover:text-caramel-deep"
                              aria-label={`Tambah ${item.name}`}
                            >
                              <PlusIcon className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <span className="font-display text-sm text-ink">
                            {formatRupiah(item.price * qty)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>

              <section aria-labelledby="service-label">
                <p
                  id="service-label"
                  className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted"
                >
                  Layanan
                </p>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {serviceOptions.map((option) => {
                    const active = cart.service === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => cart.setService(option.id)}
                        aria-pressed={active}
                        className={`flex flex-col items-start gap-1 rounded-lg border px-2.5 py-2.5 text-left transition ${
                          active
                            ? "border-ink bg-ink text-cream"
                            : "border-ink/20 bg-cream text-ink hover:border-ink/50"
                        }`}
                      >
                        <span className="text-[11px] font-bold leading-tight">
                          {option.label}
                        </span>
                        <span
                          className={`text-[9px] leading-tight ${
                            active ? "text-cream/60" : "text-muted"
                          }`}
                        >
                          {option.note}
                        </span>
                      </button>
                    );
                  })}
                </div>
                {cart.service === "delivery" && (
                  <p className="mt-2 text-[10.5px] leading-relaxed text-muted">
                    Ongkir menyesuaikan jarak dari Ruko Wow Sawojajar dan
                    dikonfirmasi lewat WhatsApp.
                  </p>
                )}
              </section>

              <section className="space-y-3" aria-label="Data pesanan">
                <div>
                  <label
                    htmlFor="cart-name"
                    className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted"
                  >
                    Nama pemesan <span className="text-caramel-deep">*</span>
                  </label>
                  <input
                    ref={nameRef}
                    id="cart-name"
                    type="text"
                    value={cart.name}
                    onChange={(event) => {
                      cart.setName(event.target.value);
                      if (nameError) setNameError(false);
                    }}
                    placeholder="Contoh: Rani"
                    autoComplete="name"
                    aria-invalid={nameError}
                    className={`mt-1.5 w-full rounded-lg border bg-cream px-3 py-2.5 text-[13px] outline-none transition placeholder:text-muted/60 focus:border-ink ${
                      nameError ? "border-red-600" : "border-ink/20"
                    }`}
                  />
                  {nameError && (
                    <p className="mt-1 text-[10.5px] font-semibold text-red-700">
                      Isi nama dulu supaya pesanan mudah dikenali.
                    </p>
                  )}
                </div>

                {cart.service === "delivery" && (
                  <div>
                    <label
                      htmlFor="cart-address"
                      className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted"
                    >
                      Alamat antar <span className="text-caramel-deep">*</span>
                    </label>
                    <textarea
                      ref={addressRef}
                      id="cart-address"
                      value={cart.address}
                      onChange={(event) => {
                        cart.setAddress(event.target.value);
                        if (addressError) setAddressError(false);
                      }}
                      rows={2}
                      placeholder="Nama jalan, nomor rumah, patokan"
                      aria-invalid={addressError}
                      className={`mt-1.5 w-full resize-none rounded-lg border bg-cream px-3 py-2.5 text-[13px] outline-none transition placeholder:text-muted/60 focus:border-ink ${
                        addressError ? "border-red-600" : "border-ink/20"
                      }`}
                    />
                    {addressError && (
                      <p className="mt-1 text-[10.5px] font-semibold text-red-700">
                        Isi alamat antar dulu, ya.
                      </p>
                    )}
                  </div>
                )}

                <div>
                  <label
                    htmlFor="cart-notes"
                    className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted"
                  >
                    Catatan (opsional)
                  </label>
                  <textarea
                    id="cart-notes"
                    value={cart.notes}
                    onChange={(event) => cart.setNotes(event.target.value)}
                    rows={2}
                    placeholder="Less sugar, no ice, tambah espresso…"
                    className="mt-1.5 w-full resize-none rounded-lg border border-ink/20 bg-cream px-3 py-2.5 text-[13px] outline-none transition placeholder:text-muted/60 focus:border-ink"
                  />
                </div>
              </section>
            </div>

            <div className="border-t border-ink/15 bg-paper px-5 pb-5 pt-4">
              <div className="flex items-end justify-between gap-3">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
                    Total
                  </p>
                  <p className="font-display text-3xl leading-none text-ink">
                    {formatRupiah(cart.subtotal)}
                  </p>
                </div>
                <p className="max-w-[180px] text-right text-[9.5px] leading-relaxed text-muted">
                  Ongkir / tambahan dikonfirmasi lewat WhatsApp.
                </p>
              </div>

              <a
                href={waLink(message)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleCheckout}
                className="btn-wa mt-4 w-full"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Kirim Pesanan via WhatsApp
              </a>
              <p className="mt-2 text-center text-[9.5px] leading-relaxed text-muted">
                Kamu akan diarahkan ke chat Mas O dengan rincian pesanan yang
                sudah tersusun.
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
