import { createElement as h, type ButtonHTMLAttributes, type ReactNode } from "react";

export function ActionButton({ children, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: string }) {
  return h("button", { ...props, type: "button" }, children);
}

export function Dialog({ isOpen, title, children, footer }: { isOpen: boolean; onOpenChange?: (open: boolean) => void; title?: string; children?: ReactNode; footer?: ReactNode }) {
  if (!isOpen) return null;
  return h("div", { role: "dialog", "aria-label": title }, children, footer);
}

export function SkeletonBar({ width, height }: { width?: string | number; height?: string | number }) {
  return h("div", { "aria-hidden": "true", "data-width": width, "data-height": height });
}
