import { serviceOptions, siteConfig } from "./config";
import type { MenuItem, ServiceType } from "./types";

export function formatRupiah(value: number): string {
  return `Rp${String(Math.round(value)).replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`;
}

export function formatRating(value: number): string {
  return value.toFixed(1).replace(".", ",");
}

export function waLink(message: string): string {
  return `https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(message)}`;
}

export const generalWhatsAppLink = waLink(siteConfig.whatsapp.defaultMessage);

export function getServiceLabel(service: ServiceType): string {
  return serviceOptions.find((option) => option.id === service)?.label ?? "Bawa Pulang";
}

export type OrderLine = {
  item: MenuItem;
  qty: number;
};

export type OrderDraft = {
  lines: OrderLine[];
  service: ServiceType;
  name: string;
  notes: string;
  address: string;
  total: number;
};

export function buildOrderMessage(order: OrderDraft): string {
  const rows = order.lines.map(
    (line, index) =>
      `${index + 1}. ${line.item.name} x${line.qty} — ${formatRupiah(
        line.item.price * line.qty,
      )}`,
  );

  const parts = [
    `Halo ${siteConfig.fullName}! 👋`,
    "Saya mau pesan dari website:",
    "",
    ...rows,
    "",
    `Layanan: ${getServiceLabel(order.service)}`,
    `Nama: ${order.name.trim() || "-"}`,
  ];

  if (order.notes.trim()) {
    parts.push(`Catatan: ${order.notes.trim()}`);
  }

  if (order.service === "delivery") {
    parts.push(`Alamat antar: ${order.address.trim() || "Belum diisi"}`);
  }

  parts.push("", `Total: ${formatRupiah(order.total)}`);
  parts.push("", "Mohon konfirmasi ketersediaan dan total akhirnya ya. Terima kasih!");

  return parts.join("\n");
}
