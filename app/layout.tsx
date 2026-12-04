import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Emmanuel Tabah — Full-Stack Software Engineer",
  description:
    "Portfolio of Emmanuel Tabah: full-stack engineering, backend systems, product development and open-source contributions.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Emmanuel Tabah — Full-Stack Software Engineer",
    description:
      "Building thoughtful web products, dependable backend systems and useful integrations.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
