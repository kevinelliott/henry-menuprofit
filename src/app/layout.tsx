import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MenuProfit — Menu Engineering & Profitability for Restaurants",
  description: "Know which menu items make you money and which ones don't. Menu engineering matrix, food cost analysis, and profit optimization for restaurants. $15/mo.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900 antialiased">{children}</body>
    </html>
  );
}
