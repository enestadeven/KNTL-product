import { Hero } from "./components/Hero";
import { Ticker } from "./components/Ticker";
import { BestSeller } from "./components/BestSeller";
import { MenuSection } from "./components/MenuSection";
import { WhyUs } from "./components/WhyUs";
import { Reviews } from "./components/Reviews";
import { Location } from "./components/Location";
import { getRatingSummary } from "./lib/google-places";
import { hours, siteConfig } from "./lib/config";

const schemaDays: Record<number, string> = {
  0: "Sunday",
  1: "Monday",
  2: "Tuesday",
  3: "Wednesday",
  4: "Thursday",
  5: "Friday",
  6: "Saturday",
};

function buildStructuredData(rating: { value: number; count: number }) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

  const openingHoursSpecification = hours.flatMap((day) =>
    day.shifts.map((shift) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: `https://schema.org/${schemaDays[day.day]}`,
      opens: shift.open.replace(".", ":"),
      closes: shift.close.replace(".", ":"),
    })),
  );

  return {
    "@context": "https://schema.org",
    "@type": "CafeOrCoffeeShop",
    "@id": `${siteUrl}/#cafe`,
    name: siteConfig.fullName,
    alternateName: "KNTL by Mas O",
    description: siteConfig.description,
    url: siteUrl,
    image: `${siteUrl}/menu/hero-cup.svg`,
    logo: `${siteUrl}/icon.svg`,
    telephone: `+${siteConfig.whatsapp.number}`,
    priceRange: siteConfig.priceRange,
    currenciesAccepted: "IDR",
    servesCuisine: ["Coffee", "Iced Coffee", "Non-coffee drinks"],
    hasMap: siteConfig.maps.link,
    sameAs: [siteConfig.googleReviewsLink],
    address: {
      "@type": "PostalAddress",
      streetAddress: `${siteConfig.address.line1}, ${siteConfig.address.line2}`,
      addressLocality: "Kota Malang",
      addressRegion: "Jawa Timur",
      postalCode: "65124",
      addressCountry: "ID",
    },
    areaServed: {
      "@type": "Place",
      name: "Sawojajar, Kedungkandang, Kota Malang",
    },
    openingHoursSpecification,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: rating.value,
      bestRating: 5,
      worstRating: 1,
      reviewCount: rating.count,
    },
    hasMenu: `${siteUrl}/#menu`,
  };
}

export default async function Home() {
  const rating = await getRatingSummary();
  const structuredData = buildStructuredData(rating);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <main>
        <Hero rating={rating} />
        <Ticker />
        <BestSeller />
        <MenuSection />
        <WhyUs />
        <Reviews rating={rating} />
        <Location />
      </main>
    </>
  );
}
