import React, { useState } from "react";
import { Blog } from "../Blog";
import { Search, Phone, MessageCircle } from "lucide-react";
import { Input } from "../ui/input";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Helmet } from "react-helmet";

// Add props interface
interface BlogPageProps {
  onArticleClick: (slug: string) => void;
}

export const BlogPage: React.FC<BlogPageProps> = ({ onArticleClick }) => {
  const categories = [
    "Maintenance Tips",
    "MOT Advice",
    "Seasonal Care",
    "Vehicle Safety",
    "Industry News",
    "DIY Guides",
  ];

  const popularTopics = [
    "MOT Requirements",
    "Winter Car Care",
    "Brake Maintenance",
    "Engine Diagnostics",
    "Tyre Safety",
    "Electric Vehicles",
  ];

  const [searchTerm, setSearchTerm] = useState("");

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const handleSearchSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Search submitted:", searchTerm);
  };

  const openWhatsApp = () => {
    window.open(
      "https://api.whatsapp.com/message/DSTM3QAEEC2IO1?autoload=1&app_absent=0",
      "_blank"
    );
  };

  return (
    <>
      <Helmet>
        <title>Blog & Resources | Perivale Motor Services 1</title>
        <meta name="description" content="Explore the Perivale Motor Services 1 blog in Perivale, Greenford UB6 7PP for expert automotive tips, MOT guidance, and vehicle maintenance advice." />

      </Helmet>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-50 to-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-red-600 uppercase tracking-wide">
            Blog & Resources
          </span>
          <h1 className="mt-2 text-4xl lg:text-5xl mb-6">
            Automotive Tips & Insights
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Expert advice, maintenance tips, and industry insights to help you keep
            your vehicle in perfect condition.
          </p>

          <form
            onSubmit={handleSearchSubmit}
            className="relative max-w-2xl mx-auto"
            aria-label="Search blog articles"
          >
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <Input
              type="text"
              placeholder="Search articles..."
              value={searchTerm}
              onChange={handleSearchChange}
              className="pl-12 py-4 text-lg rounded-lg border border-gray-300 focus:ring-2 focus:ring-red-500 focus:border-red-500 w-full"
            />
          </form>
        </div>
      </section>

      {/* Blog Section */}
      {/* Pass down onArticleClick to Blog component so it can handle clicks */}
      <Blog searchTerm={searchTerm} onArticleClick={onArticleClick} />

      {/* Sidebar Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-3 gap-8">
          {/* Categories */}
          <Card className="p-8 h-fit">
            <h3 className="mb-6 text-lg font-semibold">Categories</h3>
            <div className="space-y-3">
              {categories.map((category, index) => (
                <button
                  key={index}
                  className="w-full text-left px-4 py-3 rounded-lg hover:bg-red-50 hover:text-red-600 transition-colors text-gray-700"
                  aria-label={`Filter by ${category}`}
                >
                  {category}
                </button>
              ))}
            </div>
          </Card>

          {/* Popular Topics */}
          <Card className="p-8 h-fit">
            <h3 className="mb-6 text-lg font-semibold">Popular Topics</h3>
            <div className="flex flex-wrap gap-2">
              {popularTopics.map((topic, index) => (
                <button
                  key={index}
                  className="px-4 py-2 bg-gray-100 hover:bg-red-100 hover:text-red-600 rounded-full text-sm transition-colors"
                  aria-label={`Popular topic: ${topic}`}
                  onClick={() => onArticleClick(topic.toLowerCase().replace(/\s+/g, "-"))} // Example
                >
                  {topic}
                </button>
              ))}
            </div>
          </Card>

          {/* Subscribe */}
          <Card className="p-8 bg-gradient-to-br from-red-600 to-red-700 text-white h-fit">
            <h3 className="mb-4 text-white text-lg font-semibold">Stay Updated</h3>
            <p className="text-red-100 mb-6">
              Subscribe to our newsletter for the latest automotive tips and special offers.
            </p>
            <Input
              type="email"
              placeholder="Your email address"
              className="mb-4 bg-white text-black"
              aria-label="Email for newsletter subscription"
            />
            <button className="w-full bg-black hover:bg-gray-900 text-white px-6 py-3 rounded-lg transition-colors">
              Subscribe Now
            </button>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-red-600 to-red-700 text-white text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl lg:text-4xl mb-6 font-semibold">
            Need Expert Advice or Vehicle Service?
          </h2>
          <p className="text-xl mb-8 text-red-100 max-w-2xl mx-auto">
            Call us today or message us on WhatsApp to schedule your service or get guidance on vehicle care.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href="tel:02031504243">
              <Button className="bg-white text-red-600 hover:bg-gray-100 px-8 py-6 flex items-center gap-2">
                <Phone className="h-5 w-5" />
                Call: 02031504243
              </Button>
            </a>
            <Button
              onClick={openWhatsApp}
              className="bg-white text-red-600 hover:bg-gray-100 px-8 py-6 flex items-center gap-2"
            >
              <MessageCircle className="h-5 w-5" />
              WhatsApp
            </Button>
          </div>
        </div>
      </section>
    </>
  );
};
