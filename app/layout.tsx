import type { Metadata, Viewport } from "next";
import { Cairo, Tajawal } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

const tajawal = Tajawal({
  subsets: ["arabic", "latin"],
  variable: "--font-tajawal",
  display: "swap",
  weight: ["400", "500", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: "مرصد · لوحة تحكم عربية | Mirsad Admin Dashboard",
    template: "%s · مرصد",
  },
  description:
    "مرصد — قالب لوحة تحكم عربي باتجاه RTL كامل، مبني بـ Next.js و TypeScript و Tailwind CSS. Mirsad is an Arabic-first RTL admin dashboard template.",
  keywords: [
    "لوحة تحكم",
    "قالب عربي",
    "RTL",
    "Next.js",
    "Tailwind CSS",
    "admin dashboard",
    "Arabic dashboard",
  ],
  authors: [{ name: "Sameh Gad" }],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf9f7" },
    { media: "(prefers-color-scheme: dark)", color: "#0d1417" },
  ],
};

const localeScript = `(function(){try{var l=localStorage.getItem("mirsad-lang");if(l==="en"){var r=document.documentElement;r.lang="en";r.dir="ltr";}}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="ar"
      dir="rtl"
      suppressHydrationWarning
      className={`${cairo.variable} ${tajawal.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: localeScript }} />
      </head>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
