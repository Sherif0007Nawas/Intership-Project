import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nova Design Agency",
  description: "Creative Design Agency Homepage",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}