import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const sans = Schibsted_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

const description =
  "Full-stack engineer with ~3 years building production apps in Python, React, FastAPI and AWS. Real-time systems, WebRTC, and GenAI. Open to Software Engineer roles.";

export const metadata: Metadata = {
  title: "Yash Yadav · Full-stack engineer",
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
        {children}
      </body>
    </html>
  );
}
