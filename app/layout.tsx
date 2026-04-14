import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Noel's Electrical Contracting | Licensed Electrician in Modesto, CA",
  description: "Licensed electrical contractor in Modesto, CA since 2005. Residential, commercial, and agricultural — panel upgrades, solar, EV charging, ag pump stations. CSLB #862873. 5-star rated.",
  openGraph: {
    title: "Noel's Electrical Contracting | Licensed Electrician in Modesto, CA",
    description: "21 years of electrical contracting done right. Residential, commercial, and agricultural. CSLB #862873. Modesto, CA.",
    images: [{ url: "https://s3-media0.fl.yelpcdn.com/bphoto/lr-OCfgRYH9YlWzeefI91A/l.jpg" }],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Petrona:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,600&family=Nunito+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-[100dvh]">{children}</body>
    </html>
  );
}
