import { Helmet } from 'react-helmet-async';

const keywords = [
  // Top Priority Keywords
  "Taxi Near Me",
  "Call Taxi Near Me",
  "Cabs Near Me",
  "Taxi Service",
  "Cab Service",
  "Red Taxi",
  "Red Taxi Hosur",
  "Call Taxi Hosur",
  "Best Taxi Hosur",
  "Call Taxi in Hosur",
  "Hosur Call Taxi",
  "A1 Call Taxi Hosur",
  "Hosur Taxi",
  "Taxi in Hosur",
  "Best Call Taxi Hosur",
  "Taxi Hosur",
  "Hosur Cabs",
  "Call Taxi",
  "Hosur Call Taxi Number",
  "Cab Booking Hosur",
  "Hosur Taxi Service",
  "Taxi Service in Hosur",
  "Rapido Office Near Me",
  "Hosur Cab Service",
  "Cabs Near Me",
  "Yuva Call Taxi",
  "Yuva Call Taxi Hosur",
  "Taxi Service-Hosur",
  "Local Taxi Service in Hosur",
  "Local Cab Booking Hosur",
  "24 Hours Call Taxi in Hosur",
  "24/7 Call Taxi Hosur",
  "Railway Station Taxi Hosur",
  "Hosur Railway Station Cab",
  "Hosur Bus Stand Taxi",
  "SIPCOT Taxi Service Hosur",
  "SIPCOT Phase 1 Taxi",
  "SIPCOT Phase 2 Taxi",
  "Bagalur Taxi Service",
  "Dinnur Call Taxi",
  "Jeeva Nagar Taxi Service",
  "Bathalapalli Taxi Service",
  "Bathalapalli Market Taxi",
  "Rayakottai Taxi Service",
  "Rayakottai Housing Board Taxi",
  "Rayakottai Call Taxi",
  "Denkanikottai Taxi Service",
  "Kelamangalam Call Taxi",
  "Krishnagiri to Hosur Taxi",
  "Hosur to Krishnagiri Cab",
  "Alasanatham Taxi Service Hosur",
  "Anthivadi Taxi Service Hosur",
  "SBM Colony Taxi Hosur",
  "Navadhi Call Taxi Hosur",
  "Anekal to Hosur Taxi",
  "Anekal Call Taxi",
  "Poonapalli Taxi Service",
  "Belagondapalli Taxi Service",
  "Mathakondapalli Call Taxi",
  "Thally Taxi Service Hosur",
  "Perandapalli Call Taxi",
  "Kothur Taxi Hosur",
  "Muneeswar Nagar Call Taxi Hosur",
  "Berigai Call Taxi Service",
  "Mookandapalli Taxi",
  "Mathigiri Taxi Service",
  "Yuva Cabs Hosur",
  "Call Taxi Hosur Phone Number",
  "Hosur Call Taxi Contact Number",
  "Hosur Taxi Booking Number",
  "Local Call Taxi Near Me Hosur",
  "Midnight Taxi Hosur",
  "Urgent Cab Hosur",
  "Lowest Price Call Taxi Hosur",
  "Zuzuvadi Taxi Service",
  "Titan Township Taxi Service",
  "TVS Nagar Call Taxi Hosur",
  "Shanthi Nagar Call Taxi Hosur",
  "Nehru Nagar Taxi Hosur",
  "TNHB Phase 1 & Phase 2 Call Taxi Hosur",
  "HUDCO Colony Taxi Hosur",
  "Elcot IT Park Hosur Cab",
  "Hosur IT Park Taxi Service",
  "Moranapalli Industrial Area Taxi",
  "Kauvery Hospital Hosur Taxi",
  "Gunam Hospital Call Taxi",
  "St Peters Medical College Hosur Taxi",
  "Hosur Government Hospital Cab",
  "Adhiyamaan College Hosur Taxi",
  "Chandira Choodeswarar Temple Taxi Hosur",
  "Corporate Cab Service SIPCOT Hosur",
  "Monthly Taxi Rental Hosur"
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["LocalBusiness", "TaxiService"],
      "@id": "https://www.yuvacalltaxi.com/#localbusiness",
      "name": "Yuva Call Taxi",
      "alternateName": [
        "Yuva Cabs",
        "Yuva Call Taxi Hosur",
        "Hosur Call Taxi",
        "Taxi Service-Hosur"
      ],
      "telephone": "+919944271322",
      "url": "https://www.yuvacalltaxi.com/",
      "email": "bookings@yuvacalltaxi.com",
      "logo": "https://www.yuvacalltaxi.com/logo.jpg",
      "image": "https://www.yuvacalltaxi.com/logo.jpg",
      "priceRange": "₹150 - ₹2,400",
      "currenciesAccepted": "INR",
      "paymentAccepted": "Cash, UPI, Google Pay, PhonePe, Paytm, Net Banking",
      "hasMap": "https://maps.app.goo.gl/gHwiq68N6k8QekBt8",
      "sameAs": [
        "https://maps.app.goo.gl/gHwiq68N6k8QekBt8",
        "https://www.instagram.com/yuva_call_taxi_70?stkn=djVpOHU4aGhjcG1j",
        "https://www.facebook.com/share/1BwH4m16r9/"
      ],
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Dinnur Main Road, Jeeva Nagar",
        "addressLocality": "Hosur",
        "addressRegion": "Tamil Nadu",
        "postalCode": "635109",
        "addressCountry": "IN"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 12.7409,
        "longitude": 77.8253
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.9",
        "reviewCount": "103",
        "bestRating": "5",
        "worstRating": "1"
      },
      "review": [
        {
          "@type": "Review",
          "author": { "@type": "Person", "name": "Karthik Subramanian" },
          "datePublished": "2026-10-18",
          "reviewBody": "Best call taxi in Hosur. Prompt 5-minute pickup at Hosur Railway Station midnight. Clean car and polite driver.",
          "reviewRating": { "@type": "Rating", "ratingValue": "5" }
        },
        {
          "@type": "Review",
          "author": { "@type": "Person", "name": "Deepa R" },
          "datePublished": "2026-11-02",
          "reviewBody": "Very reliable local taxi service in Hosur SIPCOT area. Low fares and no hidden charges. Highly recommended!",
          "reviewRating": { "@type": "Rating", "ratingValue": "5" }
        }
      ],
      "potentialAction": {
        "@type": "ReserveAction",
        "target": {
          "@type": "EntryPoint",
          "urlTemplate": "tel:+919944271322",
          "inLanguage": "en-IN",
          "actionPlatform": [
            "http://schema.org/DesktopWebPlatform",
            "http://schema.org/MobileWebPlatform"
          ]
        },
        "result": {
          "@type": "Reservation",
          "name": "Instant Local Taxi Booking Hosur"
        }
      },
      "areaServed": [
        { "@type": "City", "name": "Hosur" },
        { "@type": "AdministrativeArea", "name": "SIPCOT Hosur" },
        { "@type": "AdministrativeArea", "name": "Bagalur" },
        { "@type": "AdministrativeArea", "name": "Dinnur" },
        { "@type": "AdministrativeArea", "name": "Jeeva Nagar" },
        { "@type": "AdministrativeArea", "name": "Hosur Railway Station" },
        { "@type": "AdministrativeArea", "name": "Hosur Bus Stand" },
        { "@type": "AdministrativeArea", "name": "Bathalapalli" },
        { "@type": "AdministrativeArea", "name": "Rayakottai" },
        { "@type": "AdministrativeArea", "name": "Rayakottai Housing Board" },
        { "@type": "AdministrativeArea", "name": "Denkanikottai" },
        { "@type": "AdministrativeArea", "name": "Kelamangalam" },
        { "@type": "AdministrativeArea", "name": "Krishnagiri" },
        { "@type": "AdministrativeArea", "name": "Perandapalli" },
        { "@type": "AdministrativeArea", "name": "Alasanatham" },
        { "@type": "AdministrativeArea", "name": "Berigai" },
        { "@type": "AdministrativeArea", "name": "Anthivadi" },
        { "@type": "AdministrativeArea", "name": "SBM Colony" },
        { "@type": "AdministrativeArea", "name": "Navadhi" },
        { "@type": "AdministrativeArea", "name": "Anekal" },
        { "@type": "AdministrativeArea", "name": "Poonapalli" },
        { "@type": "AdministrativeArea", "name": "Belagondapalli" },
        { "@type": "AdministrativeArea", "name": "Mathakondapalli" },
        { "@type": "AdministrativeArea", "name": "Thally" },
        { "@type": "AdministrativeArea", "name": "Kothur" },
        { "@type": "AdministrativeArea", "name": "Muneeswar Nagar" },
        { "@type": "AdministrativeArea", "name": "Mookandapalli" },
        { "@type": "AdministrativeArea", "name": "Mathigiri" },
        { "@type": "AdministrativeArea", "name": "Zuzuvadi" },
        { "@type": "AdministrativeArea", "name": "Titan Township" },
        { "@type": "AdministrativeArea", "name": "TVS Nagar" },
        { "@type": "AdministrativeArea", "name": "Shanthi Nagar" },
        { "@type": "AdministrativeArea", "name": "Nehru Nagar" },
        { "@type": "AdministrativeArea", "name": "TNHB Phase 1 & Phase 2" },
        { "@type": "AdministrativeArea", "name": "HUDCO Colony" },
        { "@type": "AdministrativeArea", "name": "Elcot IT Park Hosur" },
        { "@type": "AdministrativeArea", "name": "Moranapalli" }
      ],
      "openingHoursSpecification": {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        "opens": "00:00",
        "closes": "23:59"
      }
    },
    {
      "@type": "TaxiService",
      "@id": "https://www.yuvacalltaxi.com/local-taxi#service",
      "name": "Local Taxi Service in Hosur & Surrounding Areas",
      "telephone": "+919944271322",
      "url": "https://www.yuvacalltaxi.com/local-taxi",
      "description": "24/7 local taxi and cab booking across Hosur, Rayakottai, Denkanikottai, Kelamangalam, Krishnagiri, Bathalapalli, SBM Colony, Anekal & SIPCOT. Fast 5-10 minute pickup. Call +91 99442 71322.",
      "provider": {
        "@id": "https://www.yuvacalltaxi.com/#localbusiness"
      },
      "priceRange": "₹150 - ₹2,400",
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Local, Package, Airport & Outstation Tariff Chart Hosur",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Local Taxi Hosur (3 km)"
            },
            "price": "150",
            "priceCurrency": "INR",
            "description": "Local 3 km ₹150, Extra km ₹20, Night ₹200."
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Hourly Packages (1 Hr to 8 Hrs)"
            },
            "price": "400",
            "priceCurrency": "INR",
            "description": "1 Hr (10 km) to 8 Hrs (100 km) packages for Hatchback and Sedan (Non-AC & AC)."
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Bangalore Airport Transfer (Including Toll)"
            },
            "price": "2000",
            "priceCurrency": "INR",
            "description": "Hatchback ₹2,000 (AC ₹2,200) and Sedan ₹2,200 (AC ₹2,400) including toll."
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Outstation Cab Service"
            },
            "price": "10",
            "priceCurrency": "INR",
            "description": "Hatchback ₹10/km (AC ₹11/km), Sedan ₹11/km (AC ₹12/km). Bata ₹400 / ₹500. One-way (min 300 km) starts from Sedan ₹15/km and SUV ₹21/km."
          }
        ]
      },
      "areaServed": {
        "@type": "AdministrativeArea",
        "name": "Hosur and Krishnagiri District"
      }
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.yuvacalltaxi.com/local-taxi#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is the phone number for Call Taxi in Hosur?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The phone number for Yuva Call Taxi Hosur is +91 99442 71322. We are available 24 hours a day, 7 days a week for instant local taxi dispatch in 5 to 10 minutes."
          }
        },
        {
          "@type": "Question",
          "name": "How do I check the local, hourly, airport, and outstation taxi tariff?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Our official Tariff Chart on the Local Taxi page lists Local (3 km ₹150, Extra km ₹20, Night ₹200), Hourly Packages (1 Hr to 8 Hrs), Bangalore Airport (including toll), Outstation rates, and Driver Bata for Hatchback and Sedan (Non-AC & AC)."
          }
        },
        {
          "@type": "Question",
          "name": "How fast can I get a cab in Hosur, Railway Station, and Bus Stand?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Our GPS-dispatched drivers typically arrive within 3 to 5 minutes at Hosur Railway Station (Platforms 1 & 2) and Hosur Central Bus Stand. In SIPCOT, Bathalapalli, Bagalur Road, and residential areas, arrival time is 5 to 8 minutes."
          }
        },
        {
          "@type": "Question",
          "name": "Do you provide taxi service in Rayakottai and Rayakottai Housing Board?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes! Yuva Call Taxi provides 24/7 call taxi service in Rayakottai and Rayakottai Housing Board with fast doorstep pickups, direct drops to Hosur city, Krishnagiri, and Kempegowda Bengaluru Airport."
          }
        },
        {
          "@type": "Question",
          "name": "Is taxi service available in Denkanikottai, Kelamangalam, Thally, and Anekal?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes! We operate 24-hour cabs connecting Denkanikottai, Kelamangalam, Thally, Anekal, Belagondapalli, Mathakondapalli, and Berigai to Hosur and Bengaluru with transparent rates."
          }
        },
        {
          "@type": "Question",
          "name": "Is call taxi available 24 hours in Hosur for night emergencies?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes! Yuva Call Taxi operates 24/7 across Hosur for hospital emergencies, midnight train/bus arrivals, and early morning factory shift drops. Call +91 99442 71322 anytime."
          }
        },
        {
          "@type": "Question",
          "name": "Are there cabs available in SIPCOT Hosur for company shift timings?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, we regularly provide cabs for employees and executives working in SIPCOT Phase 1 & 2, TVS Motor, Ashok Leyland, Titan, Perandapalli, and nearby industrial corridors."
          }
        }
      ]
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.yuvacalltaxi.com/local-taxi#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.yuvacalltaxi.com/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Local Taxi Service in Hosur",
          "item": "https://www.yuvacalltaxi.com/local-taxi"
        }
      ]
    }
  ]
};

export default function LocalTaxiSEO() {
  return (
    <Helmet>
      {/* High-Intent Primary Ranking Title */}
      <title>Taxi Near Me, Call Taxi Near Me, Cabs Near Me - Local Taxi Hosur</title>
      <meta name="title" content="Taxi Near Me, Call Taxi Near Me, Cabs Near Me - Local Taxi Hosur" />
      <meta
        name="description"
        content="Looking for taxi near me, call taxi near me, or cabs near me in Hosur? Call Yuva Cabs +91 99442 71322 for instant 5-10 min pickup. 24/7 cab service & taxi service across Hosur."
      />
      <meta name="keywords" content={keywords.join(', ')} />
      <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
      <meta name="googlebot" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
      <link rel="canonical" href="https://www.yuvacalltaxi.com/local-taxi" />
      <link rel="alternate" hreflang="en-IN" href="https://www.yuvacalltaxi.com/local-taxi" />
      <link rel="alternate" hreflang="ta" href="https://www.yuvacalltaxi.com/local-taxi" />
      <link rel="alternate" hreflang="x-default" href="https://www.yuvacalltaxi.com/local-taxi" />

      {/* Geo tags for Local Map Pack Ranking */}
      <meta name="geo.region" content="IN-TN" />
      <meta name="geo.placename" content="Hosur, Tamil Nadu, India" />
      <meta name="geo.position" content="12.7409;77.8253" />
      <meta name="ICBM" content="12.7409, 77.8253" />
      <meta name="contact" content="+919944271322" />

      {/* Open Graph */}
      <meta property="og:type" content="business.business" />
      <meta property="og:url" content="https://www.yuvacalltaxi.com/local-taxi" />
      <meta property="og:site_name" content="Yuva Call Taxi Hosur" />
      <meta property="og:title" content="Call Taxi Hosur | 24/7 Taxi Service in Hosur - Yuva Cabs" />
      <meta
        property="og:description"
        content="Need a taxi in Hosur? Call +91 99442 71322 for instant 5-10 min pickup! 24/7 Call Taxi Hosur. Cabs at Railway Station, Bus Stand, SIPCOT & Bathalapalli."
      />
      <meta property="og:image" content="https://www.yuvacalltaxi.com/logo.jpg" />
      <meta property="og:locale" content="en_IN" />

      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content="https://www.yuvacalltaxi.com/local-taxi" />
      <meta property="twitter:title" content="Call Taxi Hosur | 24/7 Taxi Service in Hosur - Yuva Cabs" />
      <meta
        property="twitter:description"
        content="Need a taxi in Hosur? Call +91 99442 71322 for instant 5-10 min pickup! 24/7 Call Taxi Hosur. Cabs at Railway Station, Bus Stand, SIPCOT & Bathalapalli."
      />
      <meta property="twitter:image" content="https://www.yuvacalltaxi.com/logo.jpg" />

      {/* Enhanced JSON-LD Schema */}
      <script type="application/ld+json">
        {JSON.stringify(jsonLd)}
      </script>
    </Helmet>
  );
}
