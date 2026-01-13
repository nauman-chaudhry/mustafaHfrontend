import type React from "react"
import type { Metadata } from "next"
import "./globals.css"
import { Toaster } from "@/components/ui/sonner"

export const metadata: Metadata = {
  title: "Dr. Mustafa A. Hammad, MD - Board-Certified Neurologist",
  description:
    "Professional portfolio of Dr. Mustafa A. Hammad, MD - Board-Certified Neurologist specializing in Neurology, Interventional Pain Medicine, Sleep Medicine, and Clinical Neurophysiology with over 20 years of experience.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="font-sans antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  )
}

