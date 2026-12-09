import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://max-impact-inc.vercel.app"),
  title: "Max Impact Inc — Activewear & Loungewear Boutique | Kigali, Rwanda",
  description:
    "Designed with Intention. Crafted for Impact. Explore sculpting four-way compression sets, contrast-piped fleece tracksuits, court skorts, and loungewear at our Remera–Kisimenti flagship in Kigali.",
  icons: {
    icon: "/brand/01-official-icon-black-on-white.jpg",
    apple: "/brand/01-official-icon-black-on-white.jpg",
  },
  openGraph: {
    title: "Max Impact Inc (SINCE 2025) — Kigali Activewear & Loungewear",
    description:
      "Remera–Kisimenti, Kigali • Mon–Sat 9:00 AM – 8:30 PM • Inclusive XS–2XL activewear, piped tracksuits, and studio accessories.",
    images: [
      {
        url: "/brand/05-official-lockup-remera-sage.jpg",
        width: 1200,
        height: 1200,
        alt: "Max Impact Inc — Since 2025 Remera Sage Official Lockup",
      },
    ],
    locale: "en_RW",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Max Impact Inc — Activewear & Loungewear Boutique (Kigali)",
    description:
      "Designed with Intention. Crafted for Impact. Visit us in Remera–Kisimenti or order via WhatsApp (+250 792 899 652).",
    images: ["/brand/05-official-lockup-remera-sage.jpg"],
  },
};

const themeInitScript = `
try {
  var u = new URLSearchParams(window.location.search).get("theme");
  var s = (u === "light" || u === "dark") ? u : localStorage.getItem("max-impact-theme");
  var h = new Date().getHours();
  var auto = (h >= 6 && h < 18) ? "light" : "dark";
  var r = (s === "light" || s === "dark") ? s : auto;
  document.documentElement.dataset.theme = r;
  var m = document.querySelector('meta[name="color-scheme"]');
  if (m) m.setAttribute("content", (s === "light" || s === "dark") ? s : r);
} catch (e) {}
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${cormorant.variable} ${plusJakarta.variable}`}
    >
      <head>
        <meta name="color-scheme" content="light dark" />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
