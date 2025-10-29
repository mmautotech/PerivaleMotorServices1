import { Calendar, ArrowRight } from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import "../declarations.d.ts";
import Blog1 from "../assets/Blog/1.jpg";
import Blog2 from "../assets/Blog/2.jpg";
import Blog3 from "../assets/Blog/3.jpg";
import DiagnosticsImg from "../assets/Blog/Diagnostics.jpg";
import FullServicesImg from "../assets/Blog/Full_Services.jpg";
import MOT from "../assets/Blog/MOT.jpg";
import Clutch from "../assets/Blog/Clutch.jpg";
import TimingChain from "../assets/Blog/Timing chain.jpg";
import Turbo from "../assets/Blog/Turbo.jpg";
import Engine from "../assets/Blog/Engine.jpg";
import Gearbox from "../assets/Blog/Gearbox.jpg";
import TimingBelt from "../assets/Blog/TimingBelt.jpg";
import AC from "../assets/Blog/AC.jpg";
import Exhaust from "../assets/Blog/Exhaust.jpg";
import Brakes from "../assets/Blog/Brakes.jpg";
import Wheel from "../assets/Blog/Wheel.jpg";
import Vehicle_Recovery from "../assets/Blog/Vehicle_Recovery.jpg";
import Major from "../assets/Blog/Major.jpg";
import Air_Filter from "../assets/Blog/Air_Filter.jpg";

interface BlogProps {
  onArticleClick?: (slug: string) => void;
  searchTerm?: string;
}

export function Blog({ onArticleClick, searchTerm }: BlogProps) {
  const blogPosts = [
    // --- Main Articles ---
    {
      title: "10 Signs Your Car Needs Immediate Attention",
      excerpt:
        "Learn to recognize the warning signs that indicate your vehicle requires professional inspection and repair.",
      date: "October 18, 2025",
      category: "Maintenance Tips",
      image: Blog1,
      readTime: "5 min read",
      slug: "car-warning-signs",
    },
    {
      title: "Understanding MOT Requirements in the UK",
      excerpt:
        "A comprehensive guide to MOT testing, what inspectors check, and how to prepare your vehicle.",
      date: "October 12, 2025",
      category: "MOT Advice",
      image: Blog2,
      readTime: "7 min read",
      slug: "mot-requirements",
    },
    {
      title: "Winter Car Care: Essential Maintenance Tips",
      excerpt:
        "Prepare your vehicle for winter with our expert advice on seasonal maintenance and cold weather care.",
      date: "October 5, 2025",
      category: "Seasonal Care",
      image: Blog3,
      readTime: "6 min read",
      slug: "winter-care",
    },

    // --- Service SEO Articles ---
    {
      title: "Comprehensive MOT Testing Services in Perivale",
      excerpt:
        "Learn about our DVSA-approved MOT testing and free retest policy for all vehicle types.",
      date: "May 2025",
      category: "Service Guide",
      image: MOT,
      readTime: "4 min read",
      slug: "mot-testing",
    },
    {
      title: "Interim Car Service: Maintain Your Vehicle Between Full Services",
      excerpt:
        "Discover how our interim car service keeps your vehicle in top shape with essential checks and oil changes.",
      date: "May 2025",
      category: "Service Guide",
      image: FullServicesImg,
      readTime: "4 min read",
      slug: "interim-service",
    },
    {
      title: "Full Car Servicing: Keep Your Vehicle in Top Shape",
      excerpt:
        "A complete guide to full car servicing, including what’s covered and why it matters.",
      date: "May 2025",
      category: "Service Guide",
      image: Air_Filter,
      readTime: "5 min read",
      slug: "full-service",
    },

    {
      title: "Major Car Service: Comprehensive Vehicle Inspection",
      excerpt:
        "Ensure your car is fully checked and maintained with our detailed major service, including all critical systems.",
      date: "May 2025",
      category: "Service Guide",
      image: Major,
      readTime: "5 min read",
      slug: "major-service",
    },
    {
      title: "Advanced Vehicle Diagnostics: Find Faults Fast",
      excerpt:
        "Explore how our diagnostic tools identify problems before they become costly.",
      date: "May 2025",
      category: "Diagnostics",
      image: DiagnosticsImg,
      readTime: "5 min read",
      slug: "diagnostics",
    },
    {
      title: "Expert Clutch Replacement Services",
      excerpt:
        "Learn when to replace your clutch and how our specialists ensure smooth performance.",
      date: "May 2025",
      category: "Repair",
      image: Clutch,
      readTime: "4 min read",
      slug: "clutch-replacement",
    },
    {
      title: "Timing Chain or Cambelt: What You Should Know",
      excerpt:
        "Avoid expensive damage by replacing your timing chain or cambelt at the right time.",
      date: "May 2025",
      category: "Maintenance",
      image: TimingChain,
      readTime: "4 min read",
      slug: "timing-chain",
    },
    {
      title: "Turbo Replacement & Repair Services",
      excerpt:
        "Boost your car’s performance with expert turbo repair and replacement services.",
      date: "May 2025",
      category: "Performance",
      image: Turbo,
      readTime: "4 min read",
      slug: "turbo-replacement",
    },
    {
      title: "Engine Replacement & Rebuild Specialists",
      excerpt:
        "We offer full engine replacement and rebuild options with complete diagnostics.",
      date: "May 2025",
      category: "Engine Repair",
      image: Engine,
      readTime: "5 min read",
      slug: "engine-replacement",
    },
    {
      title: "Gearbox & Transmission Repair Experts",
      excerpt:
        "Professional gearbox repair, rebuild, and replacement for all vehicle types.",
      date: "May 2025",
      category: "Transmission",
      image: Gearbox,
      readTime: "5 min read",
      slug: "gearbox-transmission",
    },
    {
      title: "Cambelt & Water Pump Replacement Services",
      excerpt:
        "Ensure engine safety with timely cambelt and water pump replacements.",
      date: "May 2025",
      category: "Maintenance",
      image: TimingBelt,
      readTime: "4 min read",
      slug: "cambelt-water-pump",
    },
    {
      title: "Car Air Conditioning Repair & Re-Gas",
      excerpt:
        "Stay cool with our comprehensive air conditioning and climate control servicing.",
      date: "May 2025",
      category: "Comfort",
      image: AC,
      readTime: "4 min read",
      slug: "air-conditioning",
    },
    {
      title: "Exhaust & Emissions Testing Services",
      excerpt:
        "Keep your exhaust system clean, compliant, and efficient with expert care.",
      date: "May 2025",
      category: "Performance",
      image: Exhaust,
      readTime: "4 min read",
      slug: "exhaust-emissions",
    },
    {
      title: "Brake & Tyre Replacement Services",
      excerpt:
        "Quality brake and tyre replacements to keep your car safe and roadworthy.",
      date: "May 2025",
      category: "Safety",
      image: Brakes,
      readTime: "4 min read",
      slug: "tyres-brakes",
    },
    {
      title: "Professional Wheel Alignment Services",
      excerpt:
        "Improve your vehicle handling and tyre life with precision 4-wheel alignment.",
      date: "May 2025",
      category: "Performance",
      image: Wheel,
      readTime: "4 min read",
      slug: "wheel-alignment",
    },
    {
      title: "Vehicle Recovery & Breakdown Assistance",
      excerpt:
        "Reliable vehicle recovery and roadside assistance available 24/7 in London.",
      date: "May 2025",
      category: "Recovery",
      image: Vehicle_Recovery,
      readTime: "3 min read",
      slug: "vehicle-recovery",
    },
  ];

  const filteredPosts = searchTerm
    ? blogPosts.filter((post) =>
      post.title.toLowerCase().includes(searchTerm.toLowerCase())
    )
    : blogPosts;

  return (
    <section id="blog" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredPosts.map((post, index) => (
            <Card
              key={index}
              className="overflow-hidden hover:shadow-xl transition-all duration-300 group cursor-pointer"
              onClick={() => onArticleClick?.(post.slug)}
            >
              <div className="relative overflow-hidden">
                <ImageWithFallback
                  src={post.image}
                  alt={post.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-red-600 text-white px-3 py-1 rounded-full text-sm">
                    {post.category}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-xs sm:text-sm text-gray-500 mb-3">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3 sm:h-4 sm:w-4" />
                    <span>{post.date}</span>
                  </span>
                  <span>•</span>
                  <span>{post.readTime}</span>
                </div>

                <h3 className="mb-3 group-hover:text-red-600 transition-colors text-base sm:text-lg">
                  {post.title}
                </h3>

                <p className="text-gray-600 mb-4 text-sm sm:text-base">
                  {post.excerpt}
                </p>

                <div className="flex items-center gap-2 text-red-600 group-hover:gap-3 transition-all text-sm sm:text-base">
                  <span>Read More</span>
                  <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button
            variant="outline"
            className="border-black text-black hover:bg-gray-100"
          >
            View All Articles
          </Button>
        </div>
      </div>
    </section>
  );
}
