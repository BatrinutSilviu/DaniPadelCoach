import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { PREVIEW_IMAGE, SITE_URL } from "@/lib/site";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  title: "Dani - antrenor padel Timișoara | Act!ve Padel Academy",
  description:
    "Antrenamente de padel pentru adulți și copii în Timișoara cu Dani, antrenor certificat PadelMBA. Active Arena & X3 Padel.",
  metadataBase: new URL(SITE_URL),
  // The link preview (WhatsApp, Facebook); its title and description are the page's.
  openGraph: {
    type: "website",
    locale: "ro_RO",
    siteName: "Act!ve Padel Academy",
    images: [PREVIEW_IMAGE],
  },
  twitter: { card: "summary_large_image" },
};

// Light only, so phone browsers in dark mode don't auto-darken the page.
export const viewport: Viewport = {
  colorScheme: "only light",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ro" className={jakarta.variable}>
      <body className="flex min-h-screen flex-col bg-[#faf8f5] font-sans text-gray-800 antialiased">
        {children}
      </body>
    </html>
  );
}
