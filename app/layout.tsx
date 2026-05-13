import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "API Key Expiry Alerter — Never let API keys expire unexpectedly",
  description: "Monitor API key expiration dates across services, send alerts before expiry, and track rotation history. Built for DevOps engineers and startup CTOs."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="abecd5d5-e88b-418d-b1c3-941d2441ab60"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
