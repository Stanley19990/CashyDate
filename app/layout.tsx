import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { UserProvider } from "../contexts/UserContext"
import { LanguageProvider } from "../contexts/LanguageContext"
import { ThemeProvider } from "../components/theme-provider"
import { Toaster } from "react-hot-toast"
import { RealtimeProvider } from "../contexts/RealtimeContext"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "CashyDate - Premium Sugar Dating Platform",
  description:
    "Connect with successful Sugar Daddies and Mommies. Premium dating experience for ambitious individuals seeking mutually beneficial relationships.",
  keywords: "sugar dating, premium dating, sugar daddy, sugar mommy, luxury dating, mutually beneficial relationships",
  authors: [{ name: "CashyDate Team" }],
  creator: "CashyDate",
  publisher: "CashyDate",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "CashyDate - Premium Sugar Dating Platform",
    description:
      "Connect with successful Sugar Daddies and Mommies. Premium dating experience for ambitious individuals.",
    url: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
    siteName: "CashyDate",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "CashyDate - Premium Sugar Dating Platform",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CashyDate - Premium Sugar Dating Platform",
    description:
      "Connect with successful Sugar Daddies and Mommies. Premium dating experience for ambitious individuals.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>

<Toaster position="bottom-center" />
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
          <LanguageProvider>
            <UserProvider>
              <RealtimeProvider>
                <div className="min-h-screen bg-gradient-to-br from-purple-900 via-pink-900 to-red-900">
                  {children}
                  <Toaster
                    position="top-right"
                    toastOptions={{
                      duration: 4000,
                      style: {
                        background: "rgba(255, 255, 255, 0.1)",
                        backdropFilter: "blur(10px)",
                        color: "#fff",
                        border: "1px solid rgba(255, 255, 255, 0.2)",
                      },
                      success: {
                        iconTheme: {
                          primary: "#10B981",
                          secondary: "#fff",
                        },
                      },
                      error: {
                        iconTheme: {
                          primary: "#EF4444",
                          secondary: "#fff",
                        },
                      },
                    }}
                  />
                </div>
              </RealtimeProvider>
            </UserProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
