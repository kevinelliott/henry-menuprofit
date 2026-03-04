import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "MenuProfit — Menu Engineering Intelligence for Restaurants",
  description: "Discover which menu items make you money and which cost you. Menu engineering analysis that consultants charge $5,000 for — now $29/mo.",
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-950 text-gray-100 antialiased">{children}</body>
    </html>
  );
}
