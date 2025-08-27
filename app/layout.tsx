import type React from "react"
import type { Metadata } from "next"
import { Space_Grotesk, DM_Sans } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-heading",
})

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-body",
})

export const metadata: Metadata = {
  title: "Hazique Khalique - Data Analyst & Scientist",
  description:
    "ExcelR-certified data professional with 9 months' experience building analytics dashboards, cleaning/analyzing large datasets, and driving data-driven decisions.",
  keywords: ["Data Analyst", "Data Scientist", "Business Analyst", "SQL", "Python", "Power BI", "Tableau"],
  authors: [{ name: "Hazique Khalique" }],
  creator: "Hazique Khalique",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://hazique-khalique.vercel.app",
    title: "Hazique Khalique - Data Analyst & Scientist",
    description: "ExcelR-certified data professional specializing in analytics dashboards and data-driven insights.",
    siteName: "Hazique Khalique Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hazique Khalique - Data Analyst & Scientist",
    description: "ExcelR-certified data professional specializing in analytics dashboards and data-driven insights.",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${dmSans.variable} antialiased`}>
      <body>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange={false}>
          <Navigation />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
