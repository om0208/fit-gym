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
  title: "Elite Fitness Gym - Transform Your Body, Transform Your Life",
  description: "Join Elite Fitness Gym for state-of-the-art equipment, expert trainers, and comprehensive fitness programs. Start your transformation today!",
  keywords: "gym, fitness, personal training, group classes, weight training, cardio, nutrition",
  authors: [{ name: "Elite Fitness Gym" }],
  robots: "index, follow",
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              // Prevent browser extension interference with hydration
              if (typeof window !== 'undefined') {
                window.__NEXT_HYDRATION_CB = function() {
                  // Remove browser extension attributes that cause hydration mismatches
                  const body = document.body;
                  if (body) {
                    body.removeAttribute('bis_register');
                    const processedAttrs = Array.from(body.attributes).filter(attr => 
                      attr.name.includes('__processed_') || attr.name.includes('bis_')
                    );
                    processedAttrs.forEach(attr => body.removeAttribute(attr.name));
                  }
                };
              }
            `,
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        suppressHydrationWarning={true}
      >
        {children}
      </body>
    </html>
  );
}
