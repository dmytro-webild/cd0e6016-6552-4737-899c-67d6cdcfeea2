import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Manrope } from "next/font/google";



export const metadata: Metadata = {
  title: 'Aloe Travel Lodge - Your Luxury Retreat',
  description: 'Discover the tranquil beauty and comfort of Aloe Travel Lodge. Book your perfect getaway today amidst serene landscapes and unparalleled comfort.',
  keywords: ["travel lodge, luxury accommodation, hotel, resort, getaway, vacation, serene, peaceful, booking, rooms, amenities, destination"],
  openGraph: {
    "title": "Aloe Travel Lodge - Your Luxury Retreat",
    "description": "Discover the tranquil beauty and comfort of Aloe Travel Lodge. Book your perfect getaway today.",
    "url": "https://www.aloetravellodge.com",
    "siteName": "Aloe Travel Lodge",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/cozy-streets-small-town-south-spain_72229-532.jpg",
        "alt": "Aloe Travel Lodge exterior at sunset"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Aloe Travel Lodge - Your Luxury Retreat",
    "description": "Discover the tranquil beauty and comfort of Aloe Travel Lodge. Book your perfect getaway today.",
    "images": [
      "http://img.b2bpic.net/free-photo/cozy-streets-small-town-south-spain_72229-532.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const manrope = Manrope({
  variable: "--font-manrope",  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${manrope.variable} antialiased`}>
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
