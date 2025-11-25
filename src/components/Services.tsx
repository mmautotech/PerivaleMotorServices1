import {
  Wrench,
  Car,
  Gauge,
  Settings,
  Shield,
  Zap,
  AlignCenter,
  Fan,
  Battery,
  Truck,
  Sparkles,
  Cog,
  Activity,
  Timer,
  RefreshCw,
  RotateCcw,
  Cpu,
  Droplets,
} from "lucide-react";
import { Card } from "./ui/card";
import ArticleSerpentineBeltsReplacement from "./articles/ArticleSerpentineBeltsReplacement";

interface ServicesProps {
  limit?: number; // Optional: Show limited services for previews
}

export function Services({ limit }: ServicesProps) {
  const allServices = [
    {
      icon: Wrench,
      title: "MOT Testing",
      description:
        "Comprehensive MOT testing with same-day results and competitive prices.",
      features: ["Class 4, 5 & 7", "While You Wait", "Free Retest"],
      link: "/services/mot-testing", // ✅ Navigates to ArticleMOTTesting.tsx
    },
    {
      icon: Car,
      title: "Full Service",
      description:
        "Complete vehicle servicing following manufacturer guidelines for reliability and performance.",
      features: ["Oil & Filter Change", "Air Filter Replacement", "Fluid Top-ups", "Safety Checks"],
    },
    {
      icon: Cog,
      title: "Interim Service",
      description:
        "Essential mid-term service to maintain performance between major services.",
      features: [
        "Oil & Filter Change",
        "Basic Safety Inspection",
      ],
    },
    {
      icon: Activity,
      title: "Major Service",
      description:
        "Comprehensive inspection and replacement service for long-term reliability.",
      features: ["Oil & Filter Change", "Air Filter Replacement", "Spark Plugs", "Fluid Top-ups", "Safety Checks"],
    },
    {
      icon: RefreshCw,
      title: "Gearbox & Transmission",
      description:
        "Expert repair, maintenance, and replacement for both manual and automatic gearboxes.",
      features: [
        "Fluid Replacement",
        "Clutch & Gear Inspection",
        "Transmission Servicing",
      ],
    },
    {
      icon: Timer,
      title: "Timing Chain",
      description:
        "Replacement and inspection of your engine’s timing chain for smooth operation.",
      features: [
        "Chain & Tensioner Replacement",
        "Noise Diagnosis",
        "OEM Parts Used",
      ],
    },
    {
      icon: Zap,
      title: "Clutch Replacement",
      description:
        "Reliable clutch repair and replacement services for all makes and models.",
      features: [
        "Clutch Kit Fitting",
        "Hydraulic System Check",
        "Gear Engagement Testing",
      ],
    },

    {
      icon: Cpu,
      title: "Engine Repairs & Replacement",
      description:
        "Expert engine repairs and replacement in Perivale. Services include new motor in car, engine diagnostics, and new car engine cost estimates for petrol, diesel, and hybrid vehicles.",
      features: [
        "Engine Diagnostics",
        "New Motor in Car",
        "New Car Engine Cost",
        "Engine Replacement",
        "Mechanical Car Services"
      ],
    },


    {
      icon: Droplets,
      title: "Cambelt & Water Pump",
      description:
        "Essential cambelt and water pump replacement to prevent engine damage.",
      features: [
        "Cambelt Replacement",
        "Water Pump Change",
        "Timing Synchronization",
      ],
    },
    {
      icon: Cpu,
      title: "Engine Replacement",
      description:
        "Professional engine replacement services for petrol, diesel, and hybrid vehicles.",
      features: ["Reconditioned Engines", "Warranty Included", "OEM Components"],
    },
    {
      icon: RotateCcw,
      title: "Turbo Replacement",
      description:
        "Turbocharger repair and replacement to restore power and efficiency.",
      features: [
        "New & Reconditioned Turbos",
        "Boost Pressure Test",
        "Oil Line Check",
      ],
    },
    {
      icon: Shield,
      title: "Air Conditioning",
      description:
        "Air conditioning servicing and recharging for optimal comfort and cooling.",
      features: ["Re-Gas Service", "Leak Detection", "System Check"],
    },
    {
      icon: AlignCenter,
      title: "Wheel Alignment",
      description:
        "Ensure smooth driving and even tyre wear with precise wheel alignment.",
      features: ["4-Wheel Alignment", "Steering Adjustment", "Tyre Balancing"],
    },
    {
      icon: Fan,
      title: "Exhaust & Emissions",
      description:
        "Keep your vehicle eco-friendly and efficient with exhaust system maintenance.",
      features: ["Exhaust Replacement", "Emission Testing", "Leak Repairs"],
    },
    {
      icon: Battery,
      title: "Tyres & Brakes",
      description:
        "High-quality tyres and brake components fitted by experienced technicians.",
      features: [
        "Tyre Replacement",
        "Brake Pad & Disc Fitting",
        "Balancing & Rotation",
      ],
    },
    {
      icon: Truck,
      title: "Vehicle Recovery",
      description:
        "Fast and reliable breakdown recovery and roadside assistance.",
      features: ["Local Pickup", "Emergency Recovery", "Safe Transport"],
    },
    {
      icon: AlignCenter,
      title: "Wheel Alignment Service",
      description:
        "Precision wheel alignment to ensure smooth driving, even tyre wear, and optimal handling. We offer wheel alignment for lowered cars and full 4-wheel alignment in Perivale, Greenford, and surrounding areas.",
      features: [
        "4-Wheel Alignment",
        "Steering Adjustment",
        "Tyre Balancing",
        "Alignment for Car Price",
        "Wheel Alignment for Lowered Cars"
      ],
    },
    {
      icon: Battery,
      title: "Tyre Repair & Replacement",
      description:
        "Professional car tyre repair and replacement services, including puncture repair, cost of tyre repair, and car tyre puncture repair cost. High-quality tyres fitted by experienced technicians.",
      features: [
        "Car Tyre Repair",
        "Tyre Replacement",
        "Car Tyre Puncture Repair Cost",
        "How Much to Repair Car Tyre Puncture",
        "Balancing & Rotation"
      ],
    },
    {
      icon: Wrench,
      title: "Tyre & Wheel Services",
      description:
        "Comprehensive tyre and wheel services including inspection, replacement, balancing, and wheel bearing checks. Affordable maintenance cost of car and full tyre service available in Perivale and Greenford.",
      features: [
        "Wheel Bearing Replacement Cost",
        "Tyre & Wheel Check",
        "Car Tyre Puncture Repair",
        "Tyre Alignment Service",
        "Mechanical Car Services"
      ],
    },

  ];

  // ✅ If a limit is passed, only show that many services (used for homepage)
  const services = limit ? allServices.slice(0, limit) : allServices;

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-red-600 uppercase tracking-wide">
            Our Services
          </span>
          <h2 className="mt-2 text-3xl lg:text-4xl font-semibold">
            Comprehensive Auto Care Solutions
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            From routine maintenance to complex repairs, we offer a full range of services to keep your vehicle in top condition in Perivale, Greenford, UB6 7PP.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card
                key={index}
                className="p-6 sm:p-8 border-2 hover:border-red-600 hover:shadow-xl group transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex flex-col sm:flex-row items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 bg-red-100 rounded-xl flex items-center justify-center group-hover:bg-red-600 transition-colors">
                      <Icon className="h-6 w-6 sm:h-7 sm:w-7 text-red-600 group-hover:text-white transition-colors" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="mb-2 font-semibold text-lg">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 mb-4 text-sm sm:text-base">
                      {service.description}
                    </p>
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li
                          key={idx}
                          className="text-xs sm:text-sm text-gray-500 flex items-center gap-2"
                        >
                          <span className="w-1.5 h-1.5 bg-red-600 rounded-full flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* CTA */}
        {!limit && (
          <div className="mt-12 text-center">
            <p className="text-gray-600 mb-6">
              Can’t find what you’re looking for? We offer many more services.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-red-600 hover:text-red-700 transition-colors"
            >
              Contact us for more information
              <span>→</span>
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
