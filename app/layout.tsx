import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { CartSidebar } from "@/components/cart/CartSidebar";

export const metadata: Metadata = {
  title: {
    default: "Boutique — Premium E-Commerce",
    template: "%s | Boutique",
  },
  description:
    "Discover curated products across electronics, jewelry, clothing and more. Premium shopping experience.",
  keywords: ["ecommerce", "shopping", "boutique", "products"],
  openGraph: {
    title: "Boutique — Premium E-Commerce",
    description: "Discover curated products",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="grain min-h-screen bg-cream">
        <Navbar />
        <main className="min-h-[calc(100vh-4rem)]">{children}</main>
        <CartSidebar />
      </body>
    </html>
  );
}
