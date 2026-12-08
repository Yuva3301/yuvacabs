import { Helmet } from 'react-helmet-async';

export default function OutstationTaxiSEO() {
  const keywords = [
    "Outstation Taxi in Hosur",
    "One Way Taxi from Hosur",
    "Round Trip Taxi in Hosur",
    "Call Taxi in Hosur",
    "Hosur Call Taxi",
    "Taxi Service in Hosur",
    "Hosur Taxi Service",
    "Hosur Outstation Cabs",
    "One Way Drop Taxi Hosur",
    "Outstation Cab Hosur",
    "Hosur to Chennai Drop Taxi",
    "Hosur to Bangalore Taxi",
    "Hosur to Salem Drop Taxi",
    "Hosur to Coimbatore Cab",
    "Hosur to Tirupati Taxi",
    "Hosur to Pondicherry Cab",
    "Hosur to Ooty Taxi",
    "Hosur to Trichy Taxi",
    "Hosur to Madurai Cab",
    "Drop Taxi Hosur",
    "One Way Taxi Hosur",
    "Outstation Drop Taxi Hosur",
    "Hosur Drop Taxi 9944271322",
    "Best Outstation Cab Hosur",
    "Outstation Taxi Service Hosur",
    "Yuva Cabs Outstation",
    "Hosur to Chennai Cab",
    "Hosur to Bangalore Cab",
    "Innova Crysta Outstation Hosur",
    "Tempo Traveller Hosur",
    "Hosur Outstation Taxi 9944271322",
    "Chennai Airport Taxi from Hosur",
    "Hosur to Krishnagiri Taxi",
    "Hosur to Dharmapuri Cab",
    "Outstation Taxi Hosur Tariff",
    "Hosur to Vellore CMC Drop Taxi",
    "Hosur to Tiruvannamalai Cab",
    "Hosur to Girivalam Taxi",
    "Hosur to Pondicherry Drop Taxi",
    "Hosur to Madurai One Way Taxi",
    "Hosur to Trichy Drop Taxi",
    "Hosur to Mysore Taxi",
    "Hosur to Ooty Cab Package",
    "Hosur to Yercaud Taxi",
    "Electronic City to Hosur Taxi",
    "Silk Board to Hosur Cab",
    "Hosur to Whitefield Cab",
    "Hosur to Majestic Taxi"
  ];

  const jsonLdSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["LocalBusiness", "TaxiService"],
        "@id": "https://www.yuvacalltaxi.com/#localbusiness",
        "name": "Yuva Call Taxi",
        "alternateName": [
          "Yuva Cabs",
          "Yuva Call Taxi Hosur"
        ],
        "telephone": "+919944271322",
        "url": "https://www.yuvacalltaxi.com/",
        "email": "bookings@yuvacalltaxi.com",
        "logo": "https://www.yuvacalltaxi.com/logo.jpg",
        "image": "https://www.yuvacalltaxi.com/logo.jpg",
        "priceRange": "₹10 - ₹12 per km",
        "currenciesAccepted": "INR",
        "paymentAccepted": "Cash, UPI, Google Pay, PhonePe, Net Banking",
        "hasMap": "https://maps.app.goo.gl/gHwiq68N6k8QekBt8",
        "sameAs": [
          "https://maps.app.goo.gl/gHwiq68N6k8QekBt8",
          "https://www.instagram.com/yuva_call_taxi_70?stkn=djVpOHU4aGhjcG1j",
          "https://www.facebook.com/share/1BwH4m16r9/"
        ],
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.9",
          "reviewCount": "103",
          "bestRating": "5",
          "worstRating": "1"
        },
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
        "areaServed": [
          {
            "@type": "City",
            "name": "Hosur"
          },
          {
            "@type": "AdministrativeArea",
            "name": "Tamil Nadu"
          }
        ],
        "openingHoursSpecification": {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": [
            "Monday", "Tuesday", "Wednesday", "Thursday",
            "Friday", "Saturday", "Sunday"
          ],
          "opens": "00:00",
          "closes": "23:59"
        }
      },
      {
        "@type": "TaxiService",
        "@id": "https://www.yuvacalltaxi.com/outstation-taxi#service",
        "name": "Outstation Taxi in Hosur",
        "url": "https://www.yuvacalltaxi.com/outstation-taxi",
        "description": "Affordable outstation taxi, one-way drop cabs and round trip service from Hosur to Chennai, Bangalore, Salem, Coimbatore, Tirupati and more. Zero return fare.",
        "provider": {
          "@id": "https://www.yuvacalltaxi.com/#localbusiness"
        },
        "telephone": "+919944271322",
        "image": "https://www.yuvacalltaxi.com/logo.jpg",
        "logo": "https://www.yuvacalltaxi.com/logo.jpg",
        "priceRange": "₹10 - ₹12 per km",
        "currenciesAccepted": "INR",
        "paymentAccepted": "Cash, UPI, Card",
        "contactPoint": {
          "@type": "ContactPoint",
          "telephone": "+919944271322",
          "contactType": "customer service",
          "availableLanguage": ["Tamil", "Telugu", "Kannada", "English"],
          "contactOption": "TollFree",
          "areaServed": "IN"
        },
        "areaServed": [
          { "@type": "City", "name": "Chennai" },
          { "@type": "City", "name": "Bangalore" },
          { "@type": "City", "name": "Salem" },
          { "@type": "City", "name": "Coimbatore" },
          { "@type": "City", "name": "Tirupati" },
          { "@type": "City", "name": "Pondicherry" },
          { "@type": "City", "name": "Ooty" },
          { "@type": "City", "name": "Trichy" },
          { "@type": "City", "name": "Madurai" },
          { "@type": "City", "name": "Krishnagiri" },
          { "@type": "City", "name": "Dharmapuri" },
          { "@type": "City", "name": "Vellore" },
          { "@type": "City", "name": "Erode" },
          { "@type": "City", "name": "Namakkal" },
          { "@type": "City", "name": "Mysore" }
        ],
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "Outstation Taxi Routes from Hosur",
          "itemListElement": [
            {
              "@type": "Offer",
              "name": "Hosur to Chennai One Way Drop Taxi",
              "description": "One-way drop taxi from Hosur to Chennai. Distance: 310km, Duration: ~5.5 hours.",
              "itemOffered": {
                "@type": "Service",
                "name": "Hosur to Chennai Drop Taxi",
                "description": "Comfortable one-way drop taxi from Hosur to Chennai covering 310km in approximately 5.5 hours. Available 24/7 with AC & Non-AC vehicles."
              },
              "availability": "https://schema.org/InStock",
              "seller": {
                "@id": "https://www.yuvacalltaxi.com/outstation-taxi#service"
              }
            },
            {
              "@type": "Offer",
              "name": "Hosur to Bangalore Taxi",
              "description": "Taxi from Hosur to Bangalore. Distance: 35–55km, Duration: 45–75 minutes.",
              "itemOffered": {
                "@type": "Service",
                "name": "Hosur to Bangalore Taxi",
                "description": "Fast and reliable taxi from Hosur to Bangalore covering 35–55km in approximately 45–75 minutes. Book 24/7."
              },
              "availability": "https://schema.org/InStock",
              "seller": {
                "@id": "https://www.yuvacalltaxi.com/outstation-taxi#service"
              }
            },
            {
              "@type": "Offer",
              "name": "Hosur to Salem Drop Taxi",
              "description": "One-way drop taxi from Hosur to Salem. Distance: 160km, Duration: ~2.5 hours.",
              "itemOffered": {
                "@type": "Service",
                "name": "Hosur to Salem Drop Taxi",
                "description": "Convenient one-way drop taxi from Hosur to Salem covering 160km in approximately 2.5 hours."
              },
              "availability": "https://schema.org/InStock",
              "seller": {
                "@id": "https://www.yuvacalltaxi.com/outstation-taxi#service"
              }
            },
            {
              "@type": "Offer",
              "name": "Hosur to Coimbatore Cab",
              "description": "Outstation cab from Hosur to Coimbatore. Distance: 320km, Duration: ~5.5 hours.",
              "itemOffered": {
                "@type": "Service",
                "name": "Hosur to Coimbatore Cab",
                "description": "Comfortable outstation cab from Hosur to Coimbatore covering 320km in approximately 5.5 hours."
              },
              "availability": "https://schema.org/InStock",
              "seller": {
                "@id": "https://www.yuvacalltaxi.com/outstation-taxi#service"
              }
            },
            {
              "@type": "Offer",
              "name": "Hosur to Tirupati Pilgrimage Taxi",
              "description": "Pilgrimage taxi from Hosur to Tirupati. Distance: 245km, Duration: ~4.5 hours.",
              "itemOffered": {
                "@type": "Service",
                "name": "Hosur to Tirupati Pilgrimage Taxi",
                "description": "Reliable pilgrimage taxi from Hosur to Tirupati temple town covering 245km in approximately 4.5 hours."
              },
              "availability": "https://schema.org/InStock",
              "seller": {
                "@id": "https://www.yuvacalltaxi.com/outstation-taxi#service"
              }
            },
            {
              "@type": "Offer",
              "name": "Hosur to Pondicherry Weekend Cab",
              "description": "Weekend cab from Hosur to Pondicherry. Distance: 260km, Duration: ~5 hours.",
              "itemOffered": {
                "@type": "Service",
                "name": "Hosur to Pondicherry Weekend Cab",
                "description": "Enjoyable weekend cab from Hosur to Pondicherry covering 260km in approximately 5 hours."
              },
              "availability": "https://schema.org/InStock",
              "seller": {
                "@id": "https://www.yuvacalltaxi.com/outstation-taxi#service"
              }
            },
            {
              "@type": "Offer",
              "name": "Hosur to Ooty Hill Station Taxi",
              "description": "Hill station taxi from Hosur to Ooty. Distance: 285km, Duration: ~6.5 hours.",
              "itemOffered": {
                "@type": "Service",
                "name": "Hosur to Ooty Hill Station Taxi",
                "description": "Comfortable hill station taxi from Hosur to Ooty covering 285km via scenic ghat roads in approximately 6.5 hours."
              },
              "availability": "https://schema.org/InStock",
              "seller": {
                "@id": "https://www.yuvacalltaxi.com/outstation-taxi#service"
              }
            },
            {
              "@type": "Offer",
              "name": "Hosur to Trichy / Madurai Drop Taxi",
              "description": "One-way drop taxi from Hosur to Trichy or Madurai. Distance: 300–390km, Duration: ~5–6.5 hours.",
              "itemOffered": {
                "@type": "Service",
                "name": "Hosur to Trichy / Madurai Drop Taxi",
                "description": "Reliable one-way drop taxi from Hosur to Trichy or Madurai covering 300–390km in approximately 5–6.5 hours."
              },
              "availability": "https://schema.org/InStock",
              "seller": {
                "@id": "https://www.yuvacalltaxi.com/outstation-taxi#service"
              }
            }
          ]
        }
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.yuvacalltaxi.com/outstation-taxi#faq",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What is the outstation taxi rate from Hosur?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yuva Call Taxi offers outstation cabs in Hatchback (₹10/km Non-AC, ₹11/km AC) and Sedan (₹11/km Non-AC, ₹12/km AC) with Driver Bata of ₹400 (Hatchback) and ₹500 (Sedan). One-way drops (minimum 300 km) start from ₹15/km for Sedan and ₹21/km for SUV. Call +91 99442 71322 for booking."
            }
          },
          {
            "@type": "Question",
            "name": "Is one way drop taxi available from Hosur?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes! Yuva Call Taxi Hosur specialises in one-way drop taxi service (minimum 300 km, starting from Sedan ₹15/km and SUV ₹21/km) from Hosur to all major cities including Chennai, Bangalore, Salem, Coimbatore, Tirupati, and more. Book at +91 99442 71322."
            }
          }
        ]
      },
      {
        "@type": "WebPage",
        "@id": "https://www.yuvacalltaxi.com/outstation-taxi#webpage",
        "url": "https://www.yuvacalltaxi.com/outstation-taxi",
        "name": "Outstation Taxi in Hosur | One Way & Round Trip Cabs - Yuva Call Taxi",
        "description": "Book 24/7 outstation taxi in Hosur with Yuva Call Taxi (+91 99442 71322). One-way drop taxi & round trips to Chennai, Bangalore, Salem, Coimbatore, Tirupati, Ooty & Pondicherry. Zero return fare.",
        "inLanguage": "en-IN",
        "isPartOf": {
          "@id": "https://www.yuvacalltaxi.com/#website"
        },
        "publisher": {
          "@id": "https://www.yuvacalltaxi.com/#localbusiness"
        },
        "breadcrumb": {
          "@id": "https://www.yuvacalltaxi.com/outstation-taxi#breadcrumb"
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.yuvacalltaxi.com/outstation-taxi#breadcrumb",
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
            "name": "Outstation Taxi in Hosur",
            "item": "https://www.yuvacalltaxi.com/outstation-taxi"
          }
        ]
      }
    ]
  };

  return (
    <Helmet>
      {/* ── JSON-LD Structured Data ── */}
      <script type="application/ld+json">
        {JSON.stringify(jsonLdSchema)}
      </script>

      {/* ── Primary Meta Tags ── */}
      <title>Outstation Taxi in Hosur | One Way &amp; Round Trip Cabs - Yuva Call Taxi</title>
      <meta
        name="description"
        content="Book 24/7 outstation taxi in Hosur with Yuva Call Taxi (+91 99442 71322). One-way drop taxi & round trips to Chennai, Bangalore, Salem, Coimbatore, Tirupati, Ooty & Pondicherry. Zero return fare."
      />
      <meta name="keywords" content={keywords.join(', ')} />
      <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
      <meta name="author" content="Yuva Call Taxi Hosur" />
      <meta name="theme-color" content="#FFD43B" />

      {/* ── Canonical & hreflang ── */}
      <link rel="canonical" href="https://www.yuvacalltaxi.com/outstation-taxi" />
      <link rel="alternate" hreflang="en-IN" href="https://www.yuvacalltaxi.com/outstation-taxi" />
      <link rel="alternate" hreflang="ta" href="https://www.yuvacalltaxi.com/outstation-taxi" />
      <link rel="alternate" hreflang="x-default" href="https://www.yuvacalltaxi.com/outstation-taxi" />

      {/* ── Geo Meta Tags ── */}
      <meta name="geo.region" content="IN-TN" />
      <meta name="geo.placename" content="Hosur, Tamil Nadu, India" />
      <meta name="geo.position" content="12.7409;77.8253" />
      <meta name="ICBM" content="12.7409, 77.8253" />

      {/* ── Open Graph ── */}
      <meta property="og:type" content="business.business" />
      <meta property="og:site_name" content="Yuva Call Taxi Hosur" />
      <meta property="og:url" content="https://www.yuvacalltaxi.com/outstation-taxi" />
      <meta
        property="og:title"
        content="Outstation Taxi in Hosur | One Way &amp; Round Trip Cabs - Yuva Call Taxi"
      />
      <meta
        property="og:description"
        content="Book 24/7 outstation taxi in Hosur with Yuva Call Taxi (+91 99442 71322). One-way drop taxi & round trips to Chennai, Bangalore, Salem, Coimbatore, Tirupati, Ooty & Pondicherry. Zero return fare."
      />
      <meta property="og:image" content="https://www.yuvacalltaxi.com/logo.jpg" />
      <meta property="og:image:alt" content="Yuva Call Taxi Hosur - Outstation Taxi in Hosur" />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:locale:alternate" content="ta_IN" />
      <meta property="og:phone_number" content="+919944271322" />

      {/* ── Twitter Card ── */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta
        name="twitter:title"
        content="Outstation Taxi in Hosur | One Way &amp; Round Trip Cabs - Yuva Call Taxi"
      />
      <meta
        name="twitter:description"
        content="Book 24/7 outstation taxi in Hosur with Yuva Call Taxi (+91 99442 71322). One-way drop taxi & round trips to Chennai, Bangalore, Salem, Coimbatore, Tirupati, Ooty & Pondicherry. Zero return fare."
      />
      <meta name="twitter:image" content="https://www.yuvacalltaxi.com/logo.jpg" />
      <meta name="twitter:image:alt" content="Yuva Call Taxi Hosur - Outstation Taxi in Hosur" />
    </Helmet>
  );
}
