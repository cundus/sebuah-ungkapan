import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sebuah Ungkapan",
  description: "Catatan pribadi ala Twitter/Threads — hanya untukku.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
