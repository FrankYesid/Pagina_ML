import type { Metadata } from "next";
import { Poppins, Open_Sans } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
  weight: ["400", "600"],
});

export const metadata: Metadata = {
  title: "Modelos de Aprendizaje Supervisado y No Supervisado",
  description: "Guía interactiva para entender los principales enfoques del Aprendizaje Automático",
  keywords: ["Machine Learning", "Aprendizaje Supervisado", "Aprendizaje No Supervisado", "IA", "Inteligencia Artificial"],
  authors: [{ name: "Frank Yesid Zapata" }],
  openGraph: {
    title: "Modelos de Aprendizaje Supervisado y No Supervisado",
    description: "Guía interactiva para entender los principales enfoques del Aprendizaje Automático",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body
        className={`${poppins.variable} ${openSans.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
