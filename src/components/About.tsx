import { ImageWithFallback } from './figma/ImageWithFallback';
import { Award, Users, Clock, ThumbsUp } from 'lucide-react';

export function About() {
  const stats = [
    {
      icon: Award,
      value: '30+',
      label: 'Years Experience',
    },
    {
      icon: Users,
      value: '10,000+',
      label: 'Satisfied Customers',
    },
    {
      icon: Clock,
      value: '24/7',
      label: 'Emergency Support',
    },
    {
      icon: ThumbsUp,
      value: '98%',
      label: 'Customer Satisfaction',
    },
  ];

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1727893219229-2ab1b3e6b0df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdXRvJTIwcmVwYWlyJTIwc2VydmljZXxlbnwxfHx8fDE3NjEyNjQxODh8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Auto repair service"
                className="w-full h-[400px] sm:h-[500px] object-cover"
              />
            </div>
            {/* Decorative element */}
            <div className="hidden sm:block absolute -bottom-6 -right-6 w-32 h-32 sm:w-48 sm:h-48 bg-red-600 rounded-2xl -z-10" />
            <div className="hidden sm:block absolute -top-6 -left-6 w-32 h-32 sm:w-48 sm:h-48 bg-black rounded-2xl -z-10" />
          </div>

          {/* Right Column - Content */}
          <div className="space-y-6">
            <div>
              <span className="text-red-600 uppercase tracking-wide">About Us</span>
              <h2 className="mt-2 text-3xl lg:text-4xl">
                London's Trusted Motor Service Experts
              </h2>
            </div>

            <p className="text-lg text-gray-600">
              Established in 1995, Perivale Motor Services 1 has been serving the London community
              for over 30 years. We pride ourselves on delivering exceptional automotive services
              with honesty, transparency, and expertise.
            </p>

            <p className="text-gray-600">
              Our team of highly qualified technicians use the latest diagnostic equipment and
              genuine parts to ensure your vehicle receives the best possible care. Whether it's
              a routine service or complex repair, we treat every vehicle as if it were our own.
            </p>

            <div className="border-l-4 border-red-600 pl-6 py-2 bg-white rounded-r-lg">
              <p className="text-gray-700 italic">
                "We believe in building long-term relationships with our customers through
                honest advice, quality workmanship, and competitive pricing."
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:gap-6 pt-6">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div key={index} className="text-center p-3 sm:p-4 bg-white rounded-xl shadow-sm">
                    <Icon className="h-6 w-6 sm:h-8 sm:w-8 text-red-600 mx-auto mb-2" />
                    <div className="text-xl sm:text-2xl text-black mb-1">{stat.value}</div>
                    <div className="text-xs sm:text-sm text-gray-600">{stat.label}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
