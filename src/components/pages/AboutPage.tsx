import { About } from '../About';
import { WhyChooseUs } from '../WhyChooseUs';
import { Testimonials } from '../Testimonials';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { Award, Users, Target, Heart } from 'lucide-react';
import { Card } from '../ui/card';
import { Helmet } from 'react-helmet';
import '../../declarations.d.ts';
import AboutImage from '../../../public/assets/About.jpg';

export function AboutPage() {
  const values = [
    {
      icon: Award,
      title: 'Excellence',
      description: 'We strive for excellence in every service, using the best practices and latest technology.',
    },
    {
      icon: Users,
      title: 'Customer First',
      description: 'Your satisfaction is our priority. We build lasting relationships based on trust and quality.',
    },



    {
      icon: Target,
      title: 'Integrity',
      description: 'Honest advice and transparent pricing. We only recommend services your vehicle truly needs.',
    },
    {
      icon: Heart,
      title: 'Passion',
      description: 'Our team is passionate about cars and dedicated to keeping your vehicle running perfectly.',
    },
  ];

  const timeline = [
    {
      year: '1995',
      title: 'Foundation',
      description: 'Perivale Motor Services 1 was established with a vision to provide honest, quality automotive care.',
    },
    {
      year: '2005',
      title: 'Expansion',
      description: 'Expanded our facility and services, becoming a full-service automotive center.',
    },
    {
      year: '2015',
      title: 'Modernization',
      description: 'Invested in state-of-the-art diagnostic equipment and training for the latest vehicle technology.',
    },
    {
      year: '2025',
      title: 'Today',
      description: '30+ years of trusted service, serving thousands of satisfied customers across London.',
    },
  ];

  return (
    <>
      {/* SEO META TAGS */}
      <Helmet>
        <title>About Us | Perivale Motor Services 1 - Perivale, Greenford, UB6 7PP</title>
        <meta
          name="description"
          content="Learn about Perivale Motor Services 1 in Perivale, Greenford, UB6 7PP. Over 30 years of trusted MOT, car servicing, and repair expertise."
        />

        <meta
          name="keywords"
          content="Perivale garage, Greenford car service, UB6 7PP repairs, automotive care, MOT Perivale, car maintenance, vehicle servicing"
        />
        <meta name="robots" content="index, follow" />
      </Helmet>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-50 to-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-red-600 uppercase tracking-wide">About Us</span>
          <h1 className="mt-2 text-4xl lg:text-5xl mb-6">
            Your Trusted Automotive Partner Since 1995
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            For over 30 years, Perivale Motor Services 1 has been providing exceptional automotive
            care to the London community in Perivale, Greenford, UB6 7PP, with integrity, expertise, and dedication.
          </p>
        </div>
      </section>

      {/* Main About Section */}
      <About />

      {/* Timeline Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-red-600 uppercase tracking-wide">Our Journey</span>
            <h2 className="mt-2 text-3xl lg:text-4xl">Three Decades of Excellence</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {timeline.map((item, index) => (
              <Card key={index} className="p-6 text-center hover:shadow-xl transition-shadow">
                <div className="text-4xl text-red-600 mb-4">{item.year}</div>
                <h3 className="mb-3">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-red-600 uppercase tracking-wide">Our Values</span>
            <h2 className="mt-2 text-3xl lg:text-4xl">What Drives Us Forward</h2>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
              Our core values guide every service we provide and every interaction with our customers.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card key={index} className="p-8 text-center hover:shadow-xl transition-shadow">
                  <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Icon className="h-8 w-8 text-red-600" />
                  </div>
                  <h3 className="mb-3">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <WhyChooseUs />

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-red-600 uppercase tracking-wide">Our Team</span>
            <h2 className="mt-2 text-3xl lg:text-4xl mb-6">Expert Technicians You Can Trust</h2>
            <p className="text-lg text-gray-600 mb-6">
              Our team consists of highly skilled and certified technicians with years of experience
              in the automotive industry. Each member is passionate about cars and committed to
              delivering exceptional service.
            </p>
            <p className="text-gray-600 mb-6">
              We invest heavily in ongoing training to ensure our team stays up-to-date with the
              latest automotive technology and repair techniques. Whether you drive a classic car
              or the latest electric vehicle, our technicians have the expertise to care for it.
            </p>
            <div className="grid grid-cols-2 gap-6 mt-8">
              <div className="text-center p-4 bg-gray-50 rounded-xl">
                <div className="text-3xl text-red-600 mb-2">10+</div>
                <div className="text-sm text-gray-600">Certified Technicians</div>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-xl">
                <div className="text-3xl text-red-600 mb-2">100+</div>
                <div className="text-sm text-gray-600">Years Combined Experience</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-xl">
              <ImageWithFallback
                src={AboutImage}
                alt="Our team of expert technicians"
                className="w-full h-[500px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Testimonials />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-red-600 to-red-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl mb-6 text-white">Experience the Perivale Difference</h2>
          <p className="text-xl mb-8 text-red-100 max-w-2xl mx-auto">
            Join thousands of satisfied customers who trust us with their vehicles in Perivale, Greenford, UB6 7PP.
          </p>
          <a href="tel:02031504243">
            <button className="bg-white text-red-600 hover:bg-gray-100 px-8 py-4 rounded-lg transition-colors">
              Call Us: 02031504243
            </button>
          </a>
        </div>
      </section>
    </>
  );
}
