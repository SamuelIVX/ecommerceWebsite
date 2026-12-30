/**
 * Root App Router layout — wraps every page with Wix client context, sticky
 * header, main landmark, and footer. Sets default site metadata.
 */
import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { WixClientContextProvider } from "@/context/wixContext";

export const metadata: Metadata = {
  title: "Horizon — Everyday Apparel & Objects",
  description:
    "Editorial storefront demo built with Next.js App Router, Tailwind CSS v4, and Wix headless commerce.",
};

/**
 * HTML shell with Wix context, navbar, main landmark, and footer around every route.
 * @param children - Page content for the active route.
 * @returns The HTML shell with shared chrome.
 * @example
 * // App Router applies this layout to every route automatically
 * <RootLayout>{page}</RootLayout>
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans bg-canvas text-ink min-h-screen flex flex-col">
        <WixClientContextProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </WixClientContextProvider>
      </body>
    </html>
  );
}
