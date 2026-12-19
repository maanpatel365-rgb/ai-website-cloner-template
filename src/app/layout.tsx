import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Transformer Design Software Online – 100 kVA to 80 MVA | TransformerOS",
  description:
    "Design distribution and power transformers online with TransformerOS. Perform engineering calculations, optimise designs, generate drawings, BOM and technical reports.",
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Crect width='24' height='24' rx='7' fill='%23E87722'/%3E%3Ccircle cx='9.3' cy='12' r='4.4' fill='none' stroke='%23fff' stroke-width='2.1'/%3E%3Ccircle cx='14.7' cy='12' r='4.4' fill='none' stroke='%23fff' stroke-width='2.1'/%3E%3C/svg%3E",
  },
};

export const viewport: Viewport = {
  themeColor: "#0b1729",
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
