import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import Script from "next/script";

import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import "./globals.css";

const sans = Schibsted_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

const description =
  "Software engineer who ships real-time communication systems, backend infrastructure and developer tools. Open to full-time roles in India and remotely.";

export const metadata: Metadata = {
  title: {
    default: "Yash Yadav · Software Engineer",
    template: "%s · Yash Yadav",
  },
  description,
  openGraph: {
    title: "Yash Yadav",
    description,
    images: ["/portrait.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#fbf8f6",
};

const themeInit = `(function(){try{var t=localStorage.getItem("theme");if(t!=="dark"){t="light"}document.documentElement.setAttribute("data-theme",t)}catch(e){}})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={sans.variable} suppressHydrationWarning>
      <body>
        <Script id="theme-init" strategy="beforeInteractive">
          {themeInit}
        </Script>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
