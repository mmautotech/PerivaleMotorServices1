import { Shield, DollarSign, Clock, ThumbsUp, Users, Wrench } from 'lucide-react';

export function WhyChooseUs() {
  const reasons = [
    {
      icon: Shield,
      title: 'Certified Technicians',
      description: 'All our mechanics in Perivale, Greenford, and UB6 7PP are fully qualified and regularly trained on the latest automotive technology.',
    },
    {
      icon: DollarSign,
      title: 'Competitive Pricing',
      description: 'Fair, transparent pricing in Perivale, Greenford, and UB6 7PP with no hidden costs. We provide detailed quotes before any work begins.',
    },
    {
      icon: Clock,
      title: 'Fast Turnaround',
      description: 'We respect your time. Most services completed while you wait in Perivale, Greenford, and UB6 7PP, with courtesy vehicles available.',
    },
    {
      icon: ThumbsUp,
      title: 'Quality Guarantee',
      description: 'We stand behind our work in Perivale, Greenford, and UB6 7PP with comprehensive warranties on parts and labour.',
    },
    {
      icon: Users,
      title: 'Family Owned',
      description: 'A trusted family business in Perivale, Greenford, and UB6 7PP serving the local community for over three decades.',
    },
    {
      icon: Wrench,
      title: 'All Makes & Models',
      description: 'Expertise in servicing and repairing all vehicle makes and models in Perivale, Greenford, and UB6 7PP, from classics to modern cars.',
    },
  ];

  return (
    <section className="py-20 bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-red-600 uppercase tracking-wide">Why Choose Us</span>
          <h2 className="mt-2 text-3xl lg:text-4xl text-white">
            What Sets Us Apart
          </h2>
          <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">
            We're committed to providing the highest level of service and customer satisfaction in Perivale, Greenford, and UB6 7PP.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <div
                key={index}
                className="p-6 sm:p-8 bg-gray-900 rounded-xl hover:bg-gray-800 transition-all duration-300 border-2 border-transparent hover:border-red-600 group"
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-red-600 rounded-xl flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform">
                  <Icon className="h-6 w-6 sm:h-7 sm:w-7 text-white" />
                </div>
                <h3 className="mb-3 text-white">{reason.title}</h3>
                <p className="text-gray-400 text-sm sm:text-base">{reason.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
