import type { Metadata } from "next"
import "@/globals.css"

export const metadata: Metadata = {
  title: "North Ninety Homes | Custom Home Builder in Utah County",
  description:
    "North Ninety Homes builds custom homes, whole-home renovations, and kitchen and bathroom remodels across Utah County and the Wasatch Front.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
