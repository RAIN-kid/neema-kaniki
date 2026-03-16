import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rehema | Wealth Strategist",
  description: "Personal Finance Coach",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sw" className="scroll-smooth">
      {/* Tunatumia font-sans ya asili ya mfumo (Apple System UI). Safi na inaeleweka. */}
      <body className="font-roboto antialiased bg-white text-[#111111]">
        {children}
      </body>
    </html>
  );
}