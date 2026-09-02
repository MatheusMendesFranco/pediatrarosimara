import type { Metadata, Viewport } from "next";
import { title, description, isPublic, pageMetadata, site } from "../lib/site";
import { Header, Footer } from "./components/ui";
import "./globals.css";

export const metadata: Metadata = {
  ...pageMetadata(title, "/", description),
  robots: isPublic ? {index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1} : {index: false, follow: false},
  icons: { icon: "/favicon.svg" },
  verification: site.searchConsoleVerification ? {google: site.searchConsoleVerification} : undefined,
};
export const viewport: Viewport = {width: "device-width", initialScale: 1, themeColor: "#286D78"};
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) { return <html lang="pt-BR"><body><a className="skip-link" href="#conteudo-principal">Pular para o conteúdo</a><Header/>{children}<Footer/><script src="/site.js" defer /></body></html>; }
