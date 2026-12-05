import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Veyora Market",
  description: "A global marketplace for everyone.",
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
