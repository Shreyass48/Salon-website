import type { Metadata } from "next";
import { salon } from "@/config/salon";
import "./globals.css";

const initial = salon.name.trim().charAt(0).toUpperCase() || "S";
const icon = salon.logoImage || `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="${salon.theme.accent}"/><text x="32" y="46" text-anchor="middle" fill="white" font-family="Georgia,serif" font-size="44">${initial.replace(/[<>&"']/g, "")}</text></svg>`)}`;

export const metadata: Metadata = {
  metadataBase: new URL(salon.seo.url),
  title: salon.seo.title,
  description: salon.seo.description,
  alternates: { canonical: salon.seo.url },
  icons: { icon },
  openGraph: { title: salon.seo.title, description: salon.seo.description, url: salon.seo.url, siteName: salon.name, locale: salon.seo.locale, type: "website", images: [salon.seo.socialImage] },
  twitter: { card: "summary_large_image", title: salon.seo.title, description: salon.seo.description, images: [salon.seo.socialImage] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const theme = {
    "--background": salon.theme.background, "--surface": salon.theme.surface,
    "--foreground": salon.theme.ink, "--muted": salon.theme.muted,
    "--accent": salon.theme.accent, "--accent-light": salon.theme.accentLight,
    "--line": salon.theme.line, "--heading-font": salon.theme.headingFont, "--body-font": salon.theme.bodyFont,
  } as React.CSSProperties;
  return <html lang="en"><body style={theme}>{children}</body></html>;
}
