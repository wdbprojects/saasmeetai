import type { Metadata } from "next";
import { Nunito_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Providers from "@/app/providers";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-sans",
});

/* const nunitoSans = Nunito_Sans({
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
}); */

export const metadata: Metadata = {
  title: "SaaS MeetAI",
  description: "SaaS application for meetings with AI capabilities",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning /* className={jetbrainsMono.variable} */
    >
      <body className={`${jetbrainsMono.className} antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
