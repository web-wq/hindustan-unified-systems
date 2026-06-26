import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "HUS HSGA | Hindusthan Scouts and Guides Association Telangana",
  description: "Official portal of Hindusthan Scouts and Guides Association (HSGA) Telangana State. Character building, leadership training, and youth empowerment through scouting.",
  keywords: ["HUS HSGA", "Hindusthan Scouts and Guides", "HSGA Telangana", "Scouting India", "Character Building", "Youth Training"],
  authors: [{ name: "HSGA Telangana" }],
  icons: {
    icon: "https://res.cloudinary.com/dsqqrpzfl/image/upload/v1770199908/1769454781522_pgepvr.png",
    shortcut: "https://res.cloudinary.com/dsqqrpzfl/image/upload/v1770199908/1769454781522_pgepvr.png",
    apple: "https://res.cloudinary.com/dsqqrpzfl/image/upload/v1770199908/1769454781522_pgepvr.png",
    other: {
      rel: 'apple-touch-icon-precomposed',
      url: 'https://res.cloudinary.com/dsqqrpzfl/image/upload/v1770199908/1769454781522_pgepvr.png',
    },
  },
  openGraph: {
    title: "HUS HSGA | Hindusthan Scouts and Guides Association Telangana",
    description: "Empowering youth through discipline and service. Official Telangana State HeadQuarters portal.",
    images: ["https://res.cloudinary.com/dsqqrpzfl/image/upload/v1770199908/1769454781522_pgepvr.png"],
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script src="https://www.google.com/recaptcha/enterprise.js?render=6LeOrtUsAAAAAPjZrSCgfLNuT6fDUY255IrGeFMZ" async defer></script>
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
