import type { Metadata } from "next";
import { Archivo_Black, JetBrains_Mono } from "next/font/google";
import { getContent } from "@/lib/content";
import { ScanlineOverlay } from "@/components/layout/ScanlineOverlay";
import { AppShell } from "@/components/layout/AppShell";
import "./globals.css";

const archivo = Archivo_Black({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-archivo",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin", "cyrillic"],
  variable: "--font-jetbrains",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const { site } = await getContent();
  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
    title: site.meta.title,
    description: site.meta.description,
    openGraph: {
      title: site.meta.title,
      description: site.meta.description,
      images: [{ url: site.meta.ogImage }],
      locale: "ru_RU",
      type: "website",
    },
    icons: {
      icon: "/favicon.svg",
    },
    twitter: {
      card: "summary_large_image",
      title: site.meta.title,
      description: site.meta.description,
      images: [site.meta.ogImage],
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { site } = await getContent();

  return (
    <html lang="ru" data-theme="dark" suppressHydrationWarning>
      <body className={`${archivo.variable} ${jetbrains.variable}`}>
        <ScanlineOverlay />
        <AppShell sections={site.sections}>{children}</AppShell>
      </body>
    </html>
  );
}
