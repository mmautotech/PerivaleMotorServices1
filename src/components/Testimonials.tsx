import { useState, useEffect } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { Card } from './ui/card';

export function Testimonials() {
  const testimonials = [
    {
      name: 'James Mitchell',
      location: 'Ealing',
      rating: 5,
      text: 'Excellent service! The team at Perivale Motor Services 1 diagnosed and fixed my car issue quickly. Very professional and honest about what needed doing. Will definitely be returning.',
      date: 'October 2025',
    },
    {
      name: 'Sarah Williams',
      location: 'Greenford',
      rating: 5,
      text: 'Best garage in West London! Fair prices, quick turnaround, and the staff are always friendly and helpful. They explain everything clearly and never try to sell you services you don\'t need.',
      date: 'September 2025',
    },
    {
      name: 'David Thompson',
      location: 'Perivale',
      rating: 5,
      text: 'I\'ve been using Perivale Motor Services 1 for over 10 years now. Consistently excellent service, whether it\'s a simple MOT or major repairs. Highly recommended!',
      date: 'October 2025',
    },
    {
      name: 'Emma Roberts',
      location: 'Northolt',
      rating: 5,
      text: 'Fantastic experience from start to finish. Booked my MOT online, got it done while I waited, and they even washed my car! The team went above and beyond.',
      date: 'September 2025',
    },
    {
      name: 'Michael Brown',
      location: 'Hanwell',
      rating: 5,
      text: 'Professional, reliable, and trustworthy. The mechanics really know their stuff and always take the time to explain what work is needed and why. Great value for money.',
      date: 'August 2025',
    },
    {
      name: 'Lisa Anderson',
      location: 'Acton',
      rating: 5,
      text: 'Can\'t recommend them enough! My car broke down unexpectedly and they fitted me in the same day. Fixed the problem efficiently and at a very reasonable price. True lifesavers!',
      date: 'October 2025',
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [animate, setAnimate] = useState(false);

  const prevTestimonial = () => {
    setAnimate(true);
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const nextTestimonial = () => {
    setAnimate(true);
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  // Auto-slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setAnimate(true);
      setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // Reset animation state after animation completes
  useEffect(() => {
    if (animate) {
      const timeout = setTimeout(() => setAnimate(false), 500); // 500ms = animation duration
      return () => clearTimeout(timeout);
    }
  }, [animate]);

  const testimonial = testimonials[currentIndex];

  return (
    <section className="py-10 bg-white ">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-16">
          <span className="text-red-600 uppercase tracking-wide">Testimonials</span>
          <h2 className="mt-2 text-3xl lg:text-4xl">What Our Customers Say</h2>
          <p className="mt-4 text-lg text-gray-600">
            Don't just take our word for it. Here's what our valued customers have to say about our services.
          </p>
        </div>

        <div className={`transition-transform duration-500 ease-in-out ${animate ? 'translate-x-[-20px] opacity-0' : 'translate-x-0 opacity-100'}`}>
          <Card className="p-6 relative hover:shadow-xl transition-shadow duration-300">
            <Quote className="absolute top-4 right-4 h-6 w-6 sm:h-8 sm:w-8 text-red-100" />
            <div className="flex gap-1 mb-4 justify-center">
              {[...Array(testimonial.rating)].map((_, i) => (
                <Star key={i} className="h-4 w-4 sm:h-5 sm:w-5 fill-red-600 text-red-600" />
              ))}
            </div>
            <p className="text-gray-700 mb-6 relative z-10 text-sm sm:text-base">"{testimonial.text}"</p>
            <div className="border-t border-gray-200 pt-4">
              <p className="text-black text-sm sm:text-base">{testimonial.name}</p>
              <div className="flex items-center justify-between mt-1">
                <p className="text-xs sm:text-sm text-gray-500">{testimonial.location}</p>
                <p className="text-xs sm:text-sm text-gray-400">{testimonial.date}</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Slider Navigation */}
        <div className="mt-8 flex justify-center gap-4">
          <button
            onClick={prevTestimonial}
            className="p-3 bg-red-600 hover:bg-red-700 text-white rounded-full"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={nextTestimonial}
            className="p-3 bg-red-600 hover:bg-red-700 text-white rounded-full"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600">
            Join thousands of satisfied customers who trust us with their vehicles.
          </p>
        </div>
      </div>
    </section>
  );
}
