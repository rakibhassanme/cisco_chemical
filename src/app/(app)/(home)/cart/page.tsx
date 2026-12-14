import { CartView } from "@/modules/products/ui/views/cart-view";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cart",
  description: "Review the industrial and specialty chemicals in your cart before checkout.",
  robots: { index: false, follow: false },
};

export default function CartPage() {
  return (
    <div className="pt-20 bg-slate-50 min-h-screen">
      <CartView />
    </div>
  );
}
