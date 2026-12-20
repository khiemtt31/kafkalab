import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KafkaLab",
  description: "KafkaLab",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-neutral-950 antialiased selection:bg-blue-100 selection:text-neutral-950">
        {children}
      </body>
    </html>
  );
}
