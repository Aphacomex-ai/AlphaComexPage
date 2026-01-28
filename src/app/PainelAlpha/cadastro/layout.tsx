import type { Metadata } from "next";
import "./style.css";
import { Toaster } from "sonner";
import { Avatar } from "@radix-ui/react-avatar";

export const metadata: Metadata = {
  title: "Cadastro de Usuarios Alpha-Comex",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br">
      <body className="overflow-hidden">{children}
        <Toaster richColors position="top-right" /></body>
    </html>
  );
}