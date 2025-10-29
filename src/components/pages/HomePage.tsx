import { Hero } from '../Hero';
import { Services } from '../Services';
import { WhyChooseUs } from '../WhyChooseUs';
import { Testimonials } from '../Testimonials';
import { Button } from '../ui/button';
import { Wrench, Phone } from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: 'home' | 'services' | 'about' | 'blog' | 'contact') => void;
}

const openWhatsApp = () => {
  window.open(
    "https://api.whatsapp.com/message/DSTM3QAEEC2IO1?autoload=1&app_absent=0",
    "_blank"
  );
};

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <>
      <Hero />


      <WhyChooseUs />

      {/* Services Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">


          <Services />

          <div className="text-center mt-9">
            <Button
              onClick={() => onNavigate('services')}
              className="bg-red-600 hover:bg-red-700 text-white px-8 py-6"
            >
              <Wrench className="h-5 w-5 mr-2" />
              View All Services
            </Button>
          </div>
        </div>
      </section>



      {/* Testimonials Preview */}
      <section className="py-20 bg-white" >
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
              <Button variant="outline" className="bg-red border-white text-red hover:bg-red/10 px-8 py-6">
                <Phone className="h-5 w-5 mr-2" />
                Call Us: 02031504243
              </Button>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
