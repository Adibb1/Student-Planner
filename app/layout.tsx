import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { Provider } from "@/components/ui/provider";
import { site } from "@/config/site";
import { themeInitScript } from "@/lib/theme";

// A clean, modern sans-serif used for everything (headings and body).
const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: { default: `${site.name} | Student Planner`, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  appleWebApp: { capable: true, title: site.name, statusBarStyle: "black-translucent" },
};

export const viewport: Viewport = {
  themeColor: site.themeColor,
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`dark ${sans.variable}`} suppressHydrationWarning>
      <head>
        {/* Sets light/dark before the page paints. A script is fine here because this is a server component. */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}
