import NavBar from "@/components/NavBar";
import HeroSection from "@/components/HeroSection";
import MarketsSection from "@/components/MarketsSection";
import ServicesSection from "@/components/ServicesSection";
import AboutSection from "@/components/AboutSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import PhotosSection from "@/components/PhotosSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main
      className="min-h-[100dvh]"
      style={{ backgroundColor: "oklch(0.98 0.006 85)", color: "oklch(0.22 0.050 237)", fontFamily: "'Nunito Sans', sans-serif" }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "Noel's Electrical Contracting",
            "description": "Licensed electrical contractor in Modesto, CA since 2005. Residential, commercial, and agricultural electrical work.",
            "telephone": "(209) 236-1030",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "7624 Kemper Rd",
              "addressLocality": "Modesto",
              "addressRegion": "CA",
              "postalCode": "95357",
              "addressCountry": "US"
            },
            "url": "https://noels-electrical-contracting.vercel.app",
            "foundingDate": "2005",
            "openingHoursSpecification": [
              {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                "opens": "07:00",
                "closes": "16:00"
              }
            ],
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "5",
              "reviewCount": "6"
            },
            "areaServed": ["Modesto, CA", "Stanislaus County"],
            "hasCredential": "CSLB Licensed Electrical Contractor #862873",
            "priceRange": "$$",
            "image": "https://s3-media0.fl.yelpcdn.com/bphoto/lr-OCfgRYH9YlWzeefI91A/l.jpg",
            "sameAs": [
              "https://www.yelp.com/biz/noels-electrical-contracting-service-modesto"
            ]
          })
        }}
      />
      <NavBar />
      <HeroSection />
      <MarketsSection />
      <ServicesSection />
      <AboutSection />
      <TestimonialsSection />
      <PhotosSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
