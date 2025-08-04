import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { AuthProvider } from "@/components/auth-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "EduPlatform - E-Learning Management System",
  description: "Comprehensive e-learning platform for online education, course management, and student progress tracking.",
  keywords: ["EduPlatform", "e-learning", "online education", "course management", "student progress", "Next.js"],
  authors: [{ name: "EduPlatform Team" }],
  openGraph: {
    title: "EduPlatform - E-Learning Management System",
    description: "Comprehensive e-learning platform for online education and course management",
    url: "https://eduplatform.com",
    siteName: "EduPlatform",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "EduPlatform - E-Learning Management System",
    description: "Comprehensive e-learning platform for online education and course management",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <AuthProvider>
          {children}
          <Toaster />
        </AuthProvider>
      </body>
    </html>
  );
}
