import { Button } from './ui/button';
import { CheckCircle } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import '../declarations.d.ts';
import heroImage from '../assets/Hero.jpg';

export function Hero() {
  const openWhatsApp = () => {
    window.open(
      "https://api.whatsapp.com/message/DSTM3QAEEC2IO1?autoload=1&app_absent=0",
      "_blank"
    );
  };

  return (
    <section
      id="home"
      className="relative bg-gradient-to-br from-gray-50 to-white py-20 lg:py-32"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className="space-y-6">
            <div className="inline-block">
              <span className="bg-red-600 text-white px-4 py-2 rounded-full">
                Trusted Since 1995
              </span>
            </div>

            <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900">
              Professional Motor Services in London
            </h1>

            <p className="text-lg text-gray-600">
              Your trusted partner for all automotive needs. From routine maintenance to
              complex repairs, we keep your vehicle running smoothly with expert care and
              attention.
            </p>

            <div className="space-y-3">
              {[
                'MOT Testing & Repairs',
                'Full Service & Maintenance',
                'Diagnostics & Fault Finding',
                'Competitive Prices',
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-red-600 flex-shrink-0" />
                  <span className="text-gray-700">{item}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4 pt-4">
              <Button
                onClick={openWhatsApp}
                className="bg-red-600 hover:bg-red-700 text-white px-8 py-6 text-lg rounded-full shadow-md transition-transform duration-300 hover:scale-105"
              >
                Book Appointment
              </Button>
              <Button
                variant="outline"
                onClick={() => window.open("tel:02031504243")}
                className="border-black text-black hover:bg-red-700 px-8 py-6 text-lg rounded-full transition-transform duration-300 hover:scale-105"
              >
                Call Us Now
              </Button>

            </div>
          </div>

          {/* Right Column - Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src={heroImage}
                alt="Professional mechanics at work"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>

            {/* Floating Stats Card */}
            <div className="absolute -bottom-6 left-4 sm:-left-6 bg-white p-4 sm:p-6 rounded-xl shadow-xl border-l-4 border-red-600">
              <div className="flex items-center gap-2 sm:gap-4">
                <div>
                  <div className="text-2xl sm:text-3xl text-red-600 font-bold">30+</div>
                  <div className="text-xs sm:text-sm text-gray-600">Years Experience</div>
                </div>
                <div className="w-px h-8 sm:h-12 bg-gray-200" />
                <div>
                  <div className="text-2xl sm:text-3xl text-red-600 font-bold">10k+</div>
                  <div className="text-xs sm:text-sm text-gray-600">Happy Customers</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
