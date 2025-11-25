import { useNavigate } from "react-router-dom";
import { Calendar, ArrowRight } from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import "../declarations.d.ts";

interface BlogProps {
  searchTerm?: string;
  onArticleClick?: (slug: string) => void;
}


export function Blog({ searchTerm }: BlogProps) {
  const navigate = useNavigate(); // React Router navigation

  const blogPosts = [
    {
      title: "Serpentine Belt Replacement & Maintenance",
      excerpt:
        "Learn how to identify wear on your serpentine belt, understand its importance, and when to replace it to avoid engine issues.",
      date: "November 2025",
      category: "serpentine-belt",
      image: '/assets/Blog/Serpentine-belt.jpg',
      readTime: "4 min read",
      slug: "serpentine-belts-replacement",
    },

    {
      title: "10 Signs Your Car Needs Immediate Attention",
      excerpt:
        "Learn to recognize the warning signs that indicate your vehicle requires professional inspection and repair.",
      date: "October 18, 2025",
      category: "Maintenance Tips",
      image: '/assets/Blog/1.jpg',
      readTime: "5 min read",
      slug: "car-warning-signs",
    },
    {
      title: "Understanding MOT Requirements in the UK",
      excerpt:
        "A comprehensive guide to MOT testing, what inspectors check, and how to prepare your vehicle.",
      date: "October 12, 2025",
      category: "MOT Advice",
      image: '/assets/Blog/2.jpg',
      readTime: "7 min read",
      slug: "mot-requirements",
    },
    {
      title: "Winter Car Care: Essential Maintenance Tips",
      excerpt:
        "Prepare your vehicle for winter with our expert advice on seasonal maintenance and cold weather care.",
      date: "October 5, 2025",
      category: "Seasonal Care",
      image: '/assets/Blog/3.jpg',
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
      image: '/assets/Blog/MOT.jpg',
      readTime: "4 min read",
      slug: "mot-testing",
    },
    {
      title: "Interim Car Service: Maintain Your Vehicle Between Full Services",
      excerpt:
        "Discover how our interim car service keeps your vehicle in top shape with essential checks and oil changes.",
      date: "May 2025",
      category: "Service Guide",
      image: '/assets/Blog/Full_Services.jpg',
      readTime: "4 min read",
      slug: "interim-service",
    },
    {
      title: "Full Car Servicing: Keep Your Vehicle in Top Shape",
      excerpt:
        "A complete guide to full car servicing, including what’s covered and why it matters.",
      date: "May 2025",
      category: "Service Guide",
      image: '/assets/Blog/Air_Filter.jpg',
      readTime: "5 min read",
      slug: "full-service",
    },

    {
      title: "Major Car Service: Comprehensive Vehicle Inspection",
      excerpt:
        "Ensure your car is fully checked and maintained with our detailed major service, including all critical systems.",
      date: "May 2025",
      category: "Service Guide",
      image: '/assets/Blog/Major.jpg',
      readTime: "5 min read",
      slug: "major-service",
    },
    {
      title: "Advanced Vehicle Diagnostics: Find Faults Fast",
      excerpt:
        "Explore how our diagnostic tools identify problems before they become costly.",
      date: "May 2025",
      category: "Diagnostics",
      image: '/assets/Blog/Diagnostics.jpg',
      readTime: "5 min read",
      slug: "diagnostics",
    },
    {
      title: "Expert Clutch Replacement Services",
      excerpt:
        "Learn when to replace your clutch and how our specialists ensure smooth performance.",
      date: "May 2025",
      category: "Repair",
      image: '/assets/Blog/Clutch.jpg',
      readTime: "4 min read",
      slug: "clutch-replacement",
    },
    {
      title: "Timing Chain or Cambelt: What You Should Know",
      excerpt:
        "Avoid expensive damage by replacing your timing chain or cambelt at the right time.",
      date: "May 2025",
      category: "Maintenance",
      image: '/assets/Blog/Timing-chain.jpg',
      readTime: "4 min read",
      slug: "timing-chain",
    },
    {
      title: "Turbo Replacement & Repair Services",
      excerpt:
        "Boost your car’s performance with expert turbo repair and replacement services.",
      date: "May 2025",
      category: "Performance",
      image: '/assets/Blog/Turbo.jpg',
      readTime: "4 min read",
      slug: "turbo-replacement",
    },
    {
      title: "Engine Replacement & Rebuild Specialists",
      excerpt:
        "We offer full engine replacement and rebuild options with complete diagnostics.",
      date: "May 2025",
      category: "Engine Repair",
      image: '/assets/Blog/Engine.jpg',
      readTime: "5 min read",
      slug: "engine-replacement",
    },
    {
      title: "Gearbox & Transmission Repair Experts",
      excerpt:
        "Professional gearbox repair, rebuild, and replacement for all vehicle types.",
      date: "May 2025",
      category: "Transmission",
      image: '/assets/Blog/Gearbox.jpg',
      readTime: "5 min read",
      slug: "gearbox-transmission",
    },
    {
      title: "Cambelt & Water Pump Replacement Services",
      excerpt:
        "Ensure engine safety with timely cambelt and water pump replacements.",
      date: "May 2025",
      category: "Maintenance",
      image: '/assets/Blog/TimingBelt.jpg',
      readTime: "4 min read",
      slug: "cambelt-water-pump",
    },
    {
      title: "Car Air Conditioning Repair & Re-Gas",
      excerpt:
        "Stay cool with our comprehensive air conditioning and climate control servicing.",
      date: "May 2025",
      category: "Comfort",
      image: '/assets/Blog/AC.jpg',
      readTime: "4 min read",
      slug: "air-conditioning",
    },
    {
      title: "Exhaust & Emissions Testing Services",
      excerpt:
        "Keep your exhaust system clean, compliant, and efficient with expert care.",
      date: "May 2025",
      category: "Performance",
      image: '/assets/Blog/Exhaust.jpg',
      readTime: "4 min read",
      slug: "exhaust-emissions",
    },
    {
      title: "Brake & Tyre Replacement Services",
      excerpt:
        "Quality brake and tyre replacements to keep your car safe and roadworthy.",
      date: "May 2025",
      category: "Safety",
      image: '/assets/Blog/Brakes.jpg',
      readTime: "4 min read",
      slug: "tyres-brakes",
    },
    {
      title: "Professional Wheel Alignment Services",
      excerpt:
        "Improve your vehicle handling and tyre life with precision 4-wheel alignment.",
      date: "May 2025",
      category: "Performance",
      image: '/assets/Blog/Wheel.jpg',
      readTime: "4 min read",
      slug: "wheel-alignment",
    },
    {
      title: "Vehicle Recovery & Breakdown Assistance",
      excerpt:
        "Reliable vehicle recovery and roadside assistance available 24/7 in London.",
      date: "May 2025",
      category: "Recovery",
      image: '/assets/Blog/Vehicle_Recovery.jpg',
      readTime: "3 min read",
      slug: "vehicle-recovery",
    },
  ];

  const filteredPosts = searchTerm
    ? blogPosts.filter((post) =>
      post.title.toLowerCase().includes(searchTerm.toLowerCase())
    )
    : blogPosts;

  const handleClick = (slug: string) => {
    navigate(`/blog/${slug}`); // Navigate to the article page
  };

  return (
    <section id="blog" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredPosts.map((post, index) => (
            <Card
              key={index}
              className="overflow-hidden hover:shadow-xl transition-all duration-300 group cursor-pointer"
              onClick={() => handleClick(post.slug)}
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
            onClick={() => navigate("/blog")}
          >
            View All Articles
          </Button>
        </div>
      </div>
    </section>
  );
}
