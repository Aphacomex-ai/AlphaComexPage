import type { Metadata } from "next";
import "./style.css";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: "Habilitação RADAR – Coletor Semi-Automatizado",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br">
      <body>{children}
        <Toaster richColors position="top-right" /></body>
    </html>
  );
}