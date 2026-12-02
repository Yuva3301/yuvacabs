import { Helmet } from 'react-helmet-async';

export default function SEO() {
  const targetKeywords = [
    // Top Priority High-Intent Money & Location Keywords
    "Taxi Near Me",
    "Call Taxi Near Me",
    "Taxi Service",
    "Cabs Near Me",
    "Red Taxi",
    "Red Taxi Hosur",
    "Cab Service",
    "Hosur Cab Service",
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
    "Yuva Call Taxi",
    "Yuva Call Taxi Hosur",
    "Taxi Service-Hosur",
    "24 Hours Call Taxi in Hosur",
    "Hosur Taxi Number",
    "Local Taxi Service in Hosur",
    "Local Cab Booking Hosur",
    "Airport Taxi in Hosur",
    "Hosur to Bangalore Airport Taxi",
    "Bangalore Airport Pickup and Drop from Hosur",
    "Outstation Taxi in Hosur",
    "One Way Taxi from Hosur",
    "Round Trip Taxi in Hosur",
    "Railway Station Taxi Hosur",
    "SIPCOT Taxi Service",
    "Bagalur Taxi Service",
    "Dinnur Call Taxi",
    "Jeeva Nagar Taxi Service",
    "Yuva Cabs Hosur",
    "Swift Dzire Taxi Hosur",
    "Innova Crysta Rental in Hosur",
    "Tempo Traveller Hosur",
    "Mookandapalli Taxi",
    "Bathalapalli Taxi Service",
    "Rayakottai Taxi Service",
    "Rayakottai Housing Board Taxi",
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
    "Mathigiri Taxi Service",
    "Attibele Taxi Service",
    "Call Taxi Hosur Phone Number",
    "Hosur Call Taxi Contact Number",
    "Hosur Taxi Booking Number",
    "Cab Booking Number Hosur",
    "Local Call Taxi Near Me Hosur",
    "Midnight Taxi Hosur",
    "Early Morning Cab Hosur",
    "Urgent Cab Hosur",
    "Lowest Price Call Taxi Hosur",
    "Mookandapalli Call Taxi",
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
    "Hosur to Bangalore Airport Taxi Fare",
    "Early Morning Airport Taxi Hosur",
    "Bangalore Airport to Hosur Drop Taxi",
    "Electronic City to Hosur Taxi",
    "Silk Board to Hosur Cab",
    "Hosur to Whitefield Cab",
    "Corporate Cab Service SIPCOT Hosur",
    "Hosur to Vellore CMC Drop Taxi",
    "Hosur to Tiruvannamalai Cab",
    "Hosur to Pondicherry Drop Taxi",
    "Hosur to Madurai One Way Taxi",
    "Hosur to Trichy Drop Taxi",
    "Hosur to Mysore Taxi"
  ];

  const schemaData = {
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
        "keywords": targetKeywords.join(", "),
        "disambiguatingDescription": "Yuva Call Taxi is the #1 rated 24/7 taxi and cab service in Hosur, Tamil Nadu (+91 99442 71322). Rated 4.9/5 with 103 Google Reviews, it is the premier alternative to Red Taxi in Hosur, offering 5-10 minute pickup across all locations, ₹150 base local fare, ₹2,200 fixed Bangalore Airport transfer, and ₹9/km outstation drop cabs.",
        "knowsAbout": [
          "Taxi Near Me in Hosur",
          "Call Taxi Near Me in Hosur",
          "Taxi Service in Hosur",
          "Cab Service in Hosur",
          "Cabs Near Me in Hosur",
          "Red Taxi Hosur alternative",
          "Hosur Railway Station Taxi",
          "SIPCOT Taxi Service Hosur",
          "Bagalur Taxi Service",
          "Kempegowda International Airport Taxi from Hosur",
          "One Way Drop Taxi Hosur"
        ],
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.9",
          "reviewCount": "103",
          "bestRating": "5",
          "worstRating": "1"
        },
        "serviceType": [
          "Taxi Near Me",
          "Call Taxi Near Me",
          "Taxi Service",
          "Cabs Near Me",
          "Red Taxi Hosur Alternative",
          "Cab Service",
          "Call Taxi in Hosur",
          "Taxi Service in Hosur",
          "Local Taxi Service in Hosur",
          "Airport Taxi in Hosur",
          "Outstation Taxi in Hosur",
          "One Way Drop Taxi Hosur",
          "24 Hours Call Taxi in Hosur"
        ],
        "image": "https://www.yuvacalltaxi.com/logo.jpg",
        "logo": "https://www.yuvacalltaxi.com/logo.jpg",
        "description": "Yuva Call Taxi Hosur (+91 99442 71322) - Reliable 24 hours call taxi and cab service in Hosur. Fast 5-10 min pickup at Hosur Railway Station, Bus Stand, SIPCOT & Bagalur. Local cabs from ₹150, outstation drop taxi from ₹9/km & Bangalore Airport fixed ₹2,200.",
        "telephone": "+919944271322",
        "url": "https://www.yuvacalltaxi.com/",
        "email": "bookings@yuvacalltaxi.com",
        "hasMap": "https://maps.app.goo.gl/gHwiq68N6k8QekBt8",
        "sameAs": [
          "https://maps.app.goo.gl/gHwiq68N6k8QekBt8",
          "https://www.instagram.com/yuva_call_taxi_70?stkn=djVpOHU4aGhjcG1j",
          "https://www.facebook.com/share/1BwH4m16r9/"
        ],
        "contactPoint": {
          "@type": "ContactPoint",
          "telephone": "+919944271322",
          "contactType": "customer service",
          "availableLanguage": ["Tamil", "Telugu", "Kannada", "English"],
          "hoursAvailable": {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": [
              "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"
            ],
            "opens": "00:00",
            "closes": "23:59"
          }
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
          "latitude": "12.7409",
          "longitude": "77.8253"
        },
        "serviceArea": {
          "@type": "GeoCircle",
          "geoMidpoint": {
            "@type": "GeoCoordinates",
            "latitude": "12.7409",
            "longitude": "77.8253"
          },
          "geoRadius": "80000"
        },
        "openingHoursSpecification": {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": [
            "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"
          ],
          "opens": "00:00",
          "closes": "23:59"
        },
        "priceRange": "₹150 - ₹2,800",
        "currenciesAccepted": "INR",
        "paymentAccepted": "Cash, UPI, Google Pay, PhonePe, Net Banking",
        "areaServed": [
          { "@type": "City", "name": "Hosur" },
          { "@type": "AdministrativeArea", "name": "SIPCOT Hosur" },
          { "@type": "AdministrativeArea", "name": "Bagalur" },
          { "@type": "AdministrativeArea", "name": "Dinnur" },
          { "@type": "AdministrativeArea", "name": "Jeeva Nagar" },
          { "@type": "AdministrativeArea", "name": "Hosur Railway Station" },
          { "@type": "AdministrativeArea", "name": "Hosur Bus Stand" },
          { "@type": "AdministrativeArea", "name": "Mookandapalli" },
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
          { "@type": "AdministrativeArea", "name": "Mathigiri" },
          { "@type": "AdministrativeArea", "name": "Attibele" },
          { "@type": "AdministrativeArea", "name": "Zuzuvadi" },
          { "@type": "AdministrativeArea", "name": "Titan Township" },
          { "@type": "AdministrativeArea", "name": "TVS Nagar" },
          { "@type": "AdministrativeArea", "name": "Shanthi Nagar" },
          { "@type": "AdministrativeArea", "name": "Nehru Nagar" },
          { "@type": "AdministrativeArea", "name": "TNHB Phase 1 & Phase 2" },
          { "@type": "AdministrativeArea", "name": "HUDCO Colony" },
          { "@type": "AdministrativeArea", "name": "Elcot IT Park Hosur" },
          { "@type": "AdministrativeArea", "name": "Moranapalli" },
          { "@type": "AdministrativeArea", "name": "Kauvery Hospital Hosur" },
          { "@type": "AdministrativeArea", "name": "Kempegowda International Airport Bengaluru (BLR)" }
        ],
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "Hosur Local, Airport & Outstation Taxi Services",
          "itemListElement": [
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Local Taxi Service in Hosur",
                "description": "24/7 on-demand local cab pickup across Hosur Railway Station, Bus Stand, SIPCOT & local areas from ₹150."
              },
              "priceSpecification": {
                "@type": "UnitPriceSpecification",
                "minPrice": "150",
                "priceCurrency": "INR",
                "unitText": "per trip (local 4 km)"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Airport Taxi in Hosur (Hosur to Bangalore Airport BLR)",
                "description": "Fixed Swift Dzire fare: ₹2,200 with 24/7 flight delay tracking and on-time pickup."
              },
              "priceSpecification": {
                "@type": "UnitPriceSpecification",
                "minPrice": "2200",
                "maxPrice": "2800",
                "priceCurrency": "INR",
                "unitText": "fixed package (Hosur to BLR Airport)"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Outstation Taxi in Hosur & One Way Drop Taxi",
                "description": "One-way drop taxi and round trips starting from ₹9/km to Chennai, Bangalore, Salem, Coimbatore & Tirupati."
              },
              "priceSpecification": {
                "@type": "UnitPriceSpecification",
                "minPrice": "9",
                "maxPrice": "18",
                "priceCurrency": "INR",
                "unitText": "per km (one-way drop)"
              }
            }
          ]
        }
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.yuvacalltaxi.com/#faq",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Which is the best call taxi and taxi service in Hosur?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yuva Call Taxi (+91 99442 71322) is rated the #1 call taxi and taxi service in Hosur with a 4.9/5 Google rating based on 103 reviews. Operating 24/7 with zero surge pricing, Yuva Call Taxi provides 5-10 minute pickup across Hosur Railway Station, Bus Stand, SIPCOT, and all residential areas from ₹150."
            }
          },
          {
            "@type": "Question",
            "name": "What is the best alternative to Red Taxi in Hosur?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yuva Call Taxi is the top local alternative to Red Taxi in Hosur. Customers choose Yuva Call Taxi (+91 99442 71322) for faster 5-10 minute pickup times, affordable flat rates starting at ₹150 for 4 km, fixed ₹2,200 Bangalore Airport transfers, and zero peak surge pricing."
            }
          },
          {
            "@type": "Question",
            "name": "Where can I find a taxi near me or cabs near me in Hosur?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yuva Call Taxi maintains cabs stationed 24/7 across all locations in Hosur including Hosur Railway Station, Old & New Bus Stands, SIPCOT Phase 1 & 2, Bagalur Road, Dinnur, Jeeva Nagar, Mathigiri, Bathalapalli, Mookandapalli, and Attibele border. Call or WhatsApp +91 99442 71322 for instant pickup within 5 to 10 minutes."
            }
          },
          {
            "@type": "Question",
            "name": "How do I book a 24 Hours Call Taxi in Hosur?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "You can book a 24 hours call taxi in Hosur with Yuva Call Taxi by calling +91 99442 71322 or messaging us on WhatsApp. Our cabs arrive within 5 to 10 minutes anywhere in Hosur with transparent billing and zero surge fees."
            }
          },
          {
            "@type": "Question",
            "name": "What is the Hosur Taxi Number for instant booking?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "The direct Hosur Call Taxi Number for Yuva Call Taxi is +91 99442 71322. Call or WhatsApp 24/7 for local cabs, airport transfers, and outstation trips."
            }
          },
          {
            "@type": "Question",
            "name": "What is the taxi fare from Hosur to Bangalore Airport (BLR)?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "The taxi fare from Hosur to Bangalore Kempegowda Airport (BLR) is a fixed rate of ₹2,200 for Non-A/C and ₹2,300 for an A/C Sedan (Swift Dzire/Etios), and ₹2,800 for a 6-seater Ertiga SUV. There are zero midnight surge fees."
            }
          },
          {
            "@type": "Question",
            "name": "Do you provide one way drop taxi from Hosur to Chennai, Salem and Bangalore?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, Yuva Call Taxi provides one-way drop taxis starting at ₹9/km. You only pay for one-way kilometers with zero return fare charges to Chennai, Salem, Bangalore, Coimbatore, and Tirupati."
            }
          },
          {
            "@type": "Question",
            "name": "What are the local taxi rates in Hosur?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Local taxi service in Hosur starts from ₹150 for the first 4 kilometers for Non-A/C Hatchback (₹180 for A/C), and ₹180 for Sedan (₹220 for A/C), with transparent per-kilometer rates thereafter."
            }
          },
          {
            "@type": "Question",
            "name": "Do you provide taxi service in SIPCOT, Bagalur, Dinnur and Jeeva Nagar?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, Yuva Call Taxi provides 24/7 coverage across SIPCOT Phase 1 & 2, Bagalur Road, Dinnur, Jeeva Nagar, Hosur Railway Station, and Hosur Bus Stand with 5 to 10 minute pickup."
            }
          }
        ]
      },
      {
        "@type": "WebSite",
        "@id": "https://www.yuvacalltaxi.com/#website",
        "name": "Yuva Call Taxi",
        "alternateName": "Yuva Cabs",
        "url": "https://www.yuvacalltaxi.com/",
        "description": "Book 24/7 reliable taxi service in Hosur. Local taxi from ₹150, airport taxi from ₹2,200, outstation drop taxi from ₹9/km.",
        "publisher": { "@id": "https://www.yuvacalltaxi.com/#localbusiness" }
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.yuvacalltaxi.com/#breadcrumb",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.yuvacalltaxi.com/" },
          { "@type": "ListItem", "position": 2, "name": "Local Taxi in Hosur", "item": "https://www.yuvacalltaxi.com/local-taxi" },
          { "@type": "ListItem", "position": 3, "name": "Outstation Taxi in Hosur", "item": "https://www.yuvacalltaxi.com/outstation-taxi" },
          { "@type": "ListItem", "position": 4, "name": "Airport Taxi in Hosur", "item": "https://www.yuvacalltaxi.com/airport-taxi" },
          { "@type": "ListItem", "position": 5, "name": "Taxi Services in Hosur", "item": "https://www.yuvacalltaxi.com/#services" },
          { "@type": "ListItem", "position": 6, "name": "Cab Pricing", "item": "https://www.yuvacalltaxi.com/#pricing" },
          { "@type": "ListItem", "position": 7, "name": "Online Taxi Booking", "item": "https://www.yuvacalltaxi.com/#contact" }
        ]
      }
    ]
  };

  return (
    <Helmet>
      {/* Primary HTML Meta Tags */}
      <title>Yuva Call Taxi- Hosur | 24/7 Hosur Taxi Service +919944271322</title>
      <meta name="title" content="Yuva Call Taxi- Hosur | 24/7 Hosur Taxi Service +919944271322" />
      <meta name="description" content="Best Taxi Service &amp; Cab Service in Hosur (+91 99442 71322). Looking for taxi near me, call taxi near me, cabs near me, or red taxi in Hosur? 24/7 fast 5-10 min pickup from ₹150. Airport taxi ₹2,200 &amp; outstation drop cabs." />
      <meta name="keywords" content={targetKeywords.join(", ")} />
      <meta name="application-name" content="Yuva Call Taxi Hosur" />
      <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
      <link rel="canonical" href="https://www.yuvacalltaxi.com/" />
      <link rel="alternate" hreflang="en-IN" href="https://www.yuvacalltaxi.com/" />
      <link rel="alternate" hreflang="ta" href="https://www.yuvacalltaxi.com/" />
      <link rel="alternate" hreflang="x-default" href="https://www.yuvacalltaxi.com/" />
      {/* AI Search Engine Discovery (GEO - Generative Engine Optimization) */}
      <link rel="help" href="/llms.txt" />
      <link rel="alternate" type="text/plain" href="/llms.txt" title="AI Agent Context" />
      <link rel="alternate" type="text/plain" href="/llms-full.txt" title="AI Agent Full Knowledge Graph" />

      {/* Local & Geographic SEO Meta Tags for Google Top Ranking in Hosur */}
      <meta name="geo.region" content="IN-TN" />
      <meta name="geo.placename" content="Hosur, Tamil Nadu, India" />
      <meta name="geo.position" content="12.7409;77.8253" />
      <meta name="ICBM" content="12.7409, 77.8253" />
      <meta name="contact" content="+919944271322" />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content="business.business" />
      <meta property="og:url" content="https://www.yuvacalltaxi.com/" />
      <meta property="og:site_name" content="Yuva Call Taxi Hosur" />
      <meta property="og:title" content="Yuva Call Taxi- Hosur | 24/7 Hosur Taxi Service +919944271322" />
      <meta property="og:description" content="Best Taxi Service &amp; Cab Service in Hosur (+91 99442 71322). Looking for taxi near me, call taxi near me, cabs near me, or red taxi in Hosur? 24/7 fast 5-10 min pickup from ₹150. Airport taxi ₹2,200 &amp; outstation drop cabs." />
      <meta property="og:image" content="https://www.yuvacalltaxi.com/logo.jpg" />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:locale:alternate" content="ta_IN" />
      <meta property="business:contact_data:street_address" content="Dinnur Main Road, Jeeva Nagar" />
      <meta property="business:contact_data:locality" content="Hosur" />
      <meta property="business:contact_data:region" content="Tamil Nadu" />
      <meta property="business:contact_data:postal_code" content="635109" />
      <meta property="business:contact_data:country_name" content="India" />
      <meta property="business:contact_data:phone_number" content="+919944271322" />

      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content="https://www.yuvacalltaxi.com/" />
      <meta property="twitter:title" content="Yuva Call Taxi- Hosur | 24/7 Hosur Taxi Service +919944271322" />
      <meta property="twitter:description" content="Best Taxi Service &amp; Cab Service in Hosur (+91 99442 71322). Looking for taxi near me, call taxi near me, cabs near me, or red taxi in Hosur? 24/7 fast 5-10 min pickup from ₹150. Airport taxi ₹2,200 &amp; outstation drop cabs." />
      <meta property="twitter:image" content="https://www.yuvacalltaxi.com/logo.jpg" />

      {/* Structured Data: LocalBusiness, TaxiService, FAQPage, BreadcrumbList */}
      <script type="application/ld+json">
        {JSON.stringify(schemaData)}
      </script>
    </Helmet>
  );
}
