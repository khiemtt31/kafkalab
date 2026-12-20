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
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#09090b] text-red-500 antialiased selection:bg-red-950 selection:text-red-300">
        {children}
      </body>
    </html>
  );
}
