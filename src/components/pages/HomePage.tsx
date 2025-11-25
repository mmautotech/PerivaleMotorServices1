import { Hero } from "../Hero";
import { Services } from "../Services";
import { WhyChooseUs } from "../WhyChooseUs";
import { Testimonials } from "../Testimonials";
import { Button } from "../ui/button";
import { Wrench, Phone } from "lucide-react";
import { Helmet } from "react-helmet"; // ✅ SEO
import { Link } from "react-router-dom";

const openWhatsApp = () => {
  window.open(
    "https://api.whatsapp.com/message/DSTM3QAEEC2IO1?autoload=1&app_absent=0",
    "_blank"
  );
};

export function HomePage() {
  return (
    <>
      {/* ✅ SEO Meta Tags */}
      <Helmet>
        <title>
          Perivale Motor Services 1 | Garages Near Perivale, Greenford & Bideford UB67PP
        </title>
        <meta
          name="description"
          content="Perivale Motor Services 1 provides trusted MOT, car servicing, tyre repair, wheel alignment service, brake fluid service, car tyre puncture repair, gearbox & transmission repairs, and full automotive services near Perivale, Greenford, and Bideford (UB6 7PP). Book your vehicle service today!"
        />

        <meta
          name="keywords"
          content="Perivale Motor Services 1, garages near Perivale, garages near Greenford, garages in Bideford, car service UB6 7PP, MOT Perivale, Greenford car repair, tyre alignment service, car tyre repair, wheel alignment for lowered cars, cost of tyre repair, car tyre puncture repair cost, car transmission repair cost, brake fluid service cost BMW, automotive car service, major car service cost, mechanical car services"
        />
        <meta name="robots" content="index, follow" />

        {/* ✅ LocalBusiness Schema */}
        <script type="application/ld+json">
          {`
          {
            "@context": "https://schema.org",
            "@type": "AutoRepair",
            "name": "Perivale Motor Services 1",
            "image": "https://perivalemotorservices1.com/logo.ico",
            "@id": "",
            "url": "https://perivalemotorservices.com",
            "telephone": "+44 2031504243",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "67 Bideford Avenue",
              "addressLocality": "Perivale",
              "addressRegion": "Greenford",
              "postalCode": "UB6 7PP",
              "addressCountry": "UK"
            },
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": 51.541,
              "longitude": -0.321
            },
            "openingHours": "Mo-Fr 08:00-18:00",
            "sameAs": [
              "https://www.facebook.com/perivalemotorservices1",
              "https://www.instagram.com/perivalemotorservices1"
            ]
          }
          `}
        </script>
      </Helmet>

      <Hero />

      <WhyChooseUs />

      {/* Services Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Services />
          <div className="text-center mt-9">
            <Link to="/services">
              <Button className="bg-red-600 hover:bg-red-700 text-white px-8 py-6 inline-flex items-center gap-2">
                <Wrench className="h-5 w-5" />
                View All Services
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Testimonials />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-red-600 to-red-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl mb-6 text-white">
            Ready to Service Your Vehicle?
          </h2>
          <p className="text-xl mb-8 text-red-100 max-w-2xl mx-auto">
            Book an appointment today and experience professional automotive care you can trust.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button
              onClick={openWhatsApp}
              className="bg-white text-red-600 hover:bg-gray-100 px-8 py-6"
            >
              Book Appointment
            </Button>
            <a href="tel:02031504243">
              <Button
                variant="outline"
                className="bg-red border-white text-red hover:bg-red/10 px-8 py-6 flex items-center gap-2"
              >
                <Phone className="h-5 w-5" />
                Call Us: 02031504243
              </Button>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
