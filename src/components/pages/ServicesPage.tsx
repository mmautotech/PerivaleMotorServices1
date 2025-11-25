import { Services } from "../Services";
import { CheckCircle, Phone, Calendar } from "lucide-react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Helmet } from "react-helmet"; // ✅ SEO
import { Link } from "react-router-dom";

export function ServicesPage() {
  const allServices = [
    "MOT Testing",
    "Full Service",
    "Interim Service",
    "Major Service",
    "Gearbox & Transmission",
    "Timing Chain",
    "Clutch Replacement",
    "Cambelt & Water Pump",
    "Engine Replacement",
    "Turbo Replacement",
    "Air Conditioning",
    "Wheel Alignment",
    "Exhaust & Emissions",
    "Tyres & Brakes",
    "Vehicle Recovery",
  ];

  const serviceCategories = [
    {
      title: "Routine Maintenance",
      description:
        "Comprehensive service packages designed to maintain performance and extend vehicle life.",
      services: [
        "Full Service",
        "Interim Service",
        "Major Service",
        "Oil & Filter Change",
        "Brake Fluid Replacement",
        "Coolant System Service",
      ],
    },
    {
      title: "MOT & Vehicle Inspections",
      description:
        "DVSA-approved MOT testing for all vehicle classes with detailed inspections and fast turnaround.",
      services: [
        "MOT Testing (Class 4, 5, 7)",
        "Pre-MOT Inspection",
        "MOT Repairs",
        "Free Re-test",
        "While You Wait Service",
        "MOT Reminder Service",
      ],
    },
    {
      title: "Repair & Replacement Services",
      description:
        "Expert mechanical and electrical repair services using genuine parts and modern diagnostics.",
      services: [
        "Gearbox & Transmission",
        "Clutch Replacement",
        "Timing Chain",
        "Cambelt & Water Pump",
        "Engine Replacement",
        "Turbo Replacement",
      ],
    },
    {
      title: "Performance & Safety Systems",
      description:
        "Precision repair and maintenance to ensure optimal performance and on-road safety.",
      services: [
        "Brakes & Tyres",
        "Wheel Alignment",
        "Suspension Repairs",
        "Exhaust & Emissions",
        "Air Conditioning",
        "Electrical Diagnostics",
      ],
    },
    {
      title: "Emergency & Specialist Support",
      description:
        "Specialist vehicle services and emergency support when you need it most.",
      services: [
        "Vehicle Recovery",
        "DPF Cleaning",
        "ECU Remapping",
        "Battery Replacement",
        "System Diagnostics",
      ],
    },
  ];

  const whyChooseOurServices = [
    "Competitive pricing with no hidden costs",
    "Experienced and certified technicians",
    "State-of-the-art diagnostic equipment",
    "Genuine parts and quality warranties",
    "Free vehicle health checks",
    "Customer waiting area with WiFi",
  ];

  const openWhatsApp = () => {
    window.open(
      "https://api.whatsapp.com/message/DSTM3QAEEC2IO1?autoload=1&app_absent=0",
      "_blank"
    );
  };

  return (
    <>
      {/* ✅ SEO META TAGS */}
      <Helmet>
        <title>
          Services | Perivale Motor Services 1 - Perivale, Greenford, UB6 7PP
        </title>
        <meta
          name="description"
          content="From routine maintenance to complex repairs, Perivale Motor Services 1 in Perivale, Greenford, UB6 7PP provides MOT, car servicing, repairs, and expert automotive care."
        />
        <meta
          name="keywords"
          content="Perivale garage, Greenford car service, UB6 7PP repairs, MOT Perivale, car maintenance, vehicle servicing, auto repair"
        />
        <meta name="robots" content="index, follow" />
      </Helmet>

      {/* HERO SECTION */}
      <section className="bg-gradient-to-br from-gray-50 to-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-red-600 uppercase tracking-wide">
            Our Services
          </span>
          <h1 className="mt-2 text-4xl lg:text-5xl mb-6 font-semibold">
            Comprehensive Automotive Services
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            From regular maintenance to complex repairs, Perivale Motor Services
            offers everything you need to keep your car running smoothly in
            Perivale, Greenford, UB6 7PP.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href="tel:02031504243">
              <Button className="bg-red-600 hover:bg-red-700 text-white px-8 py-6">
                <Phone className="h-5 w-5 mr-2" />
                Call to Book: 02031504243
              </Button>
            </a>
            <Button
              variant="outline"
              className="border-black text-black hover:bg-gray-50 px-8 py-6"
              onClick={openWhatsApp}
            >
              <Calendar className="h-5 w-5 mr-2" />
              Schedule Online
            </Button>
          </div>
        </div>
      </section>

      {/* MAIN SERVICES GRID */}
      <Services />

      {/* SERVICE CATEGORIES */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-semibold mb-4">
              Complete Service Categories
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Explore all our service categories, each designed to provide
              reliable, high-quality vehicle care for every make and model.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {serviceCategories.map((category, index) => (
              <Card
                key={index}
                className="p-8 hover:shadow-xl transition-shadow duration-300"
              >
                <h3 className="text-red-600 mb-3 font-semibold">
                  {category.title}
                </h3>
                <p className="text-gray-600 mb-6">{category.description}</p>
                <ul className="space-y-3">
                  {category.services.map((service, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{service}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-red-600 uppercase tracking-wide">
              Service Guarantee
            </span>
            <h2 className="mt-2 text-3xl lg:text-4xl mb-6 font-semibold">
              Why Choose Perivale Motor <br /> Services 1?
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              We’re committed to quality workmanship, transparent pricing, and
              complete customer satisfaction. Every job is handled with care and
              precision.
            </p>
            <div className="space-y-4">
              {whyChooseOurServices.map((reason, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-red-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-lg">{reason}</span>
                </div>
              ))}
            </div>
          </div>

          <Card className="p-8 bg-gradient-to-br from-red-600 to-red-700 text-white">
            <h3 className="mb-6 text-white font-semibold">Service Pricing Promise</h3>
            <div className="space-y-6">
              <div>
                <h4 className="mb-2 text-white font-medium">Transparent Pricing</h4>
                <p className="text-red-100">
                  We provide detailed quotes before starting any work. No hidden
                  fees or surprises.
                </p>
              </div>
              <div>
                <h4 className="mb-2 text-white font-medium">Price Match Guarantee</h4>
                <p className="text-red-100">
                  Found a lower quote? We'll match it — ensuring you always get
                  the best value.
                </p>
              </div>
              <div>
                <h4 className="mb-2 text-white font-medium">12-Month Warranty</h4>
                <p className="text-red-100">
                  All our work is covered by a comprehensive 12-month parts and
                  labour warranty.
                </p>
              </div>
              <Button
                className="w-full bg-white text-red-600 hover:bg-gray-100 mt-4"
                onClick={openWhatsApp}
              >
                Request a Quote
              </Button>
            </div>
          </Card>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-black text-white text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl lg:text-4xl mb-6 font-semibold">
            Ready to Book Your Service?
          </h2>
          <p className="text-xl mb-8 text-gray-400 max-w-2xl mx-auto">
            Call us today or visit our workshop in Perivale, Greenford, UB6 7PP.
            We're here to keep your car performing at its best.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href="tel:02031504243">
              <Button className="bg-red-600 hover:bg-red-700 text-white px-8 py-6">
                <Phone className="h-5 w-5 mr-2" />
                02031504243
              </Button>
            </a>
            <Button
              variant="outline"
              className="bg-red-600 hover:bg-red-700 text-white px-8 py-6"
              onClick={() =>
                window.open(
                  "https://maps.app.goo.gl/SsZJzP372QqsagAE8",
                  "_blank"
                )
              }
            >
              Get Directions
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
