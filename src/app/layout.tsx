import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Nunito_Sans } from "next/font/google";



export const metadata: Metadata = {
  title: 'Coffee Shops for Deep Work | Tualauta & Iliili Asuemu',
  description: 'Find the perfect coffee shop in Tualauta and Leasina for quiet and productive remote work. Explore the best spots in Iliili Asuemu.',
  openGraph: {
    "title": "Samoa Coffee Work Guide",
    "description": "The definitive guide to productive cafes.",
    "siteName": "Samoa Coffee Work",
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Coffee Shops for Deep Work",
    "description": "Find your workspace in American Samoa."
  },
};

const nunitoSans = Nunito_Sans({
  variable: "--font-nunito-sans",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${nunitoSans.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
