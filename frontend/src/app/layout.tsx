import type { Metadata } from "next"
import "@/globals.css"

export const metadata: Metadata = {
  title: "Akamai Builds | Pools, Outdoor Kitchens & Backyards",
  description:
    "Akamai Builds designs and builds custom pools, outdoor kitchens, firepits, backyards, and custom construction projects in Southern Utah.",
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
