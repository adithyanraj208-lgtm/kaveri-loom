"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { SITE } from "@/data/site";

interface SizeChartModalProps {
  open: boolean;
  onClose: () => void;
  isKids?: boolean;
}

const KIDS_CHART = [
  { size: "2–3Y", chest: "21", waist: "20", length: "20" },
  { size: "4–5Y", chest: "23", waist: "21", length: "24" },
  { size: "6–7Y", chest: "25", waist: "22", length: "27" },
  { size: "8–9Y", chest: "27", waist: "24", length: "31" },
  { size: "10–11Y", chest: "29", waist: "26", length: "34" },
];

export function SizeChartModal({ open, onClose, isKids = false }: SizeChartModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const rect = dialog.getBoundingClientRect();
    const isOutside =
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom;
    if (isOutside) onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="size-chart-title"
      className="modal-center"
      onClose={onClose}
      onClick={handleBackdropClick}
    >
      <div className="flex items-center justify-between px-5 py-4 border-b border-line bg-cream/60">
        <h1 id="size-chart-title" className="font-serif text-2xl text-maroon">
          {isKids ? "Kids Size Guide" : "Women's Size Guide"}
        </h1>
        <button
          type="button"
          autoFocus
          onClick={onClose}
          aria-label="Close size chart"
          className="inline-flex items-center justify-center min-w-11 min-h-11 text-charcoal hover:text-maroon"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      <div className="p-5 overflow-y-auto">
        <p className="text-sm text-muted mb-4">
          All garment measurements are in inches. If you fall between two sizes, we recommend sizing up for relaxed comfort or messaging us on WhatsApp for custom ease.
        </p>

        <div className="overflow-x-auto border border-gold-border rounded-[2px]">
          {isKids ? (
            <table className="w-full text-sm text-left border-collapse">
              <caption className="visually-hidden">Kids garment measurements in inches</caption>
              <thead className="bg-cream text-maroon text-xs uppercase tracking-[0.08em]">
                <tr>
                  <th scope="col" className="px-4 py-3 font-medium">Age Size</th>
                  <th scope="col" className="px-4 py-3 font-medium">Chest (in)</th>
                  <th scope="col" className="px-4 py-3 font-medium">Waist (in)</th>
                  <th scope="col" className="px-4 py-3 font-medium">Skirt Length (in)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {KIDS_CHART.map((row) => (
                  <tr key={row.size} className="bg-ivory">
                    <th scope="row" className="px-4 py-2.5 font-medium text-charcoal">{row.size}</th>
                    <td className="px-4 py-2.5 text-muted">{row.chest}&quot;</td>
                    <td className="px-4 py-2.5 text-muted">{row.waist}&quot;</td>
                    <td className="px-4 py-2.5 text-muted">{row.length}&quot;</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <table className="w-full text-sm text-left border-collapse">
              <caption className="visually-hidden">Women&apos;s garment measurements in inches</caption>
              <thead className="bg-cream text-maroon text-xs uppercase tracking-[0.08em]">
                <tr>
                  <th scope="col" className="px-4 py-3 font-medium">Size</th>
                  <th scope="col" className="px-4 py-3 font-medium">Bust (in)</th>
                  <th scope="col" className="px-4 py-3 font-medium">Waist (in)</th>
                  <th scope="col" className="px-4 py-3 font-medium">Hip (in)</th>
                  <th scope="col" className="px-4 py-3 font-medium">Kurta / Dress Length</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {SITE.sizeChart.map((row) => (
                  <tr key={row.size} className="bg-ivory">
                    <th scope="row" className="px-4 py-2.5 font-medium text-charcoal">{row.size}</th>
                    <td className="px-4 py-2.5 text-muted">{row.bust}&quot;</td>
                    <td className="px-4 py-2.5 text-muted">{row.waist}&quot;</td>
                    <td className="px-4 py-2.5 text-muted">{row.hip}&quot;</td>
                    <td className="px-4 py-2.5 text-muted">{row.lengthNote}&quot;</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </dialog>
  );
}
