import type { Metadata } from "next";
import { Geist, Geist_Mono, Outfit,Poppins } from "next/font/google";
import "./globals.css";
import { ClerkProvider, Show, SignInButton, SignUpButton, UserButton  } from "@clerk/nextjs";

const outfit = Poppins({subsets:["devanagari"],
  weight: ["400", "600", "700"]})

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AI Content Generator",
  description: "Your personal AI writing assistant",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className={outfit.className}>
        <ClerkProvider>
          {children}
        </ClerkProvider>
        </body>
    </html>
  );
}
