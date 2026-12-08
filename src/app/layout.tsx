import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SITE_URL, site } from "@/lib/data";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const title = "Oxford Public School, Kotulpur";
const description =
  "English medium advanced primary school, C.B.S.E. curriculum in Kotulpur, West Bengal. Foundation for NEET, IIT-JEE, IAS, IPS, WBCS.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: title,
    template: `%s`,
  },
  description,
  keywords: [
    "Oxford Public School",
    "Kotulpur school",
    "CBSE school Kotulpur",
    "English medium school West Bengal",
    "primary school Kotulpur",
  ],
  authors: [{ name: site.name }],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: title,
    title,
    description,
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "School",
  name: site.name,
  description,
  email: site.email,
  telephone: site.phoneLink,
  url: SITE_URL,
  sameAs: [site.facebook],
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address,
    addressLocality: site.place,
    addressRegion: "West Bengal",
    addressCountry: "IN",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${poppins.variable} h-full antialiased`}>
      <body className="min-h-full overflow-x-hidden">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <div className="site-shell flex min-h-full flex-col">
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
