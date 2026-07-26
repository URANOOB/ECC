import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "La habitación de los gatos",
  description: "Una ilustración editorial para explorar con calma."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
