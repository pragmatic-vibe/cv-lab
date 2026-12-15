import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";

import { Providers } from "@/components/providers";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

// Another app previously served on localhost:3000 can leave a service worker
// and cached chunks behind that this origin inherits. In development, remove
// them before hydration so stale chunks can never shadow the dev server.
const DEV_ORIGIN_CLEANUP_SCRIPT = `
(function () {
  if (!("serviceWorker" in navigator)) return;
  try {
    if (sessionStorage.getItem("cv-origin-cleanup")) return;
  } catch (error) {}
  var hadRegistrations = false;
  navigator.serviceWorker.getRegistrations().then(function (registrations) {
    hadRegistrations = registrations.length > 0;
    return Promise.all(registrations.map(function (r) { return r.unregister(); }));
  }).then(function () {
    if (!window.caches) return hadRegistrations;
    return caches.keys().then(function (keys) {
      if (keys.length === 0) return hadRegistrations;
      return Promise.all(keys.map(function (key) { return caches.delete(key); })).then(function () {
        return true;
      });
    });
  }).then(function (cleaned) {
    if (!cleaned) return;
    try { sessionStorage.setItem("cv-origin-cleanup", "1"); } catch (error) {}
    location.reload();
  }).catch(function () {});
})();
`;

export const metadata: Metadata = {
  title: "CV Studio — Local-first résumé builder",
  description:
    "Craft a polished CV with live A4 preview, four professional templates, and PDF, Markdown and JSON export. Everything stays in your browser.",
  applicationName: "CV Studio",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0f0f10" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {process.env.NODE_ENV === "development" ? (
          <script
            dangerouslySetInnerHTML={{ __html: DEV_ORIGIN_CLEANUP_SCRIPT }}
          />
        ) : null}
      </head>
      <body
        className={`${inter.variable} ${jakarta.variable} ${jetbrains.variable} font-sans`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
