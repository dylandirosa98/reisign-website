import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "REI Sign - Contract Management for Real Estate Wholesalers",
  description: "Streamline your real estate wholesaling business with professional contract management, e-signatures, and AI-powered templates. Get contracts signed faster.",
  keywords: "real estate wholesaling, contract management, e-signatures, wholesale contracts, purchase agreements, assignment contracts",
  openGraph: {
    title: "REI Sign - Contract Management for Real Estate Wholesalers",
    description: "Streamline your real estate wholesaling business with professional contract management, e-signatures, and AI-powered templates.",
    type: "website",
    url: "https://reisign.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
