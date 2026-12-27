import type { Metadata } from "next";
import { Aboreto, Fraunces, Libre_Baskerville, Manrope, Montserrat, Outfit, Source_Sans_3 } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ThemeProvider } from "@/components/theme";
import { charity } from "@/lib/content";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const baskerville = Libre_Baskerville({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-baskerville",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source",
  display: "swap",
});

const aboreto = Aboreto({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-aboreto",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

const siteUrl = "https://nidaservices.org.uk";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "NIDA CS UK",
    template: "%s – NIDA CS UK",
  },
  description:
    "NIDA Community Services UK is a volunteer-run charity (1187310) working in Harrow and Sri Lanka, with a 100% donation policy.",
  applicationName: "NIDA CS UK",
  alternates: {
    canonical: "https://nidaservices.org.uk/",
  },
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
  },
  icons: {
    icon: "/media/logo-source.png",
    apple: "/media/logo-source.png",
  },
};

const themeScript = `(function(){try{document.documentElement.setAttribute("data-theme","nida");var u=new URL(location.href);if(u.searchParams.has("theme")){u.searchParams.delete("theme");history.replaceState(history.state,"",u.pathname+u.search+u.hash);}}catch(e){}})();`;

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "NGO",
  name: charity.name,
  alternateName: charity.shortName,
  url: siteUrl,
  email: charity.email,
  foundingDate: String(charity.founded),
  logo: `${siteUrl}/media/logo-source.png`,
  address: {
    "@type": "PostalAddress",
    addressCountry: "GB",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-GB"
      data-theme="nida"
      suppressHydrationWarning
      className={`${fraunces.variable} ${outfit.variable} ${baskerville.variable} ${manrope.variable} ${sourceSans.variable} ${aboreto.variable} ${montserrat.variable}`}
    >
      <body suppressHydrationWarning>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <ThemeProvider>
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}
