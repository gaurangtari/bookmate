import "./globals.css";
import Providers from "./providers";
import TopBar from "@/components/TopBar";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "EpubReader",
  description: "A modern web EPUB reader (local & private)",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Providers>
          <TopBar />
          <main className="container-max py-4">{children}</main>
        </Providers>
      </body>
    </html>
  );
}
