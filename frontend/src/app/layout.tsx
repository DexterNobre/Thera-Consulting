import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ 
  subsets: ["latin"],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: "Product Manager - Gerenciador de Produtos",
  description: "Sistema completo para gerenciamento de produtos com filtros, ordenação e paginação. Desenvolvido com Next.js, TypeScript e Tailwind CSS.",
  keywords: ["produtos", "gerenciamento", "e-commerce", "catálogo", "Next.js", "React"],
  authors: [{ name: "Product Manager Team" }],
  robots: "index, follow",
  openGraph: {
    title: "Product Manager - Gerenciador de Produtos",
    description: "Sistema completo para gerenciamento de produtos",
    type: "website",
    locale: "pt_BR",
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={inter.variable}>
      <body className={`${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}