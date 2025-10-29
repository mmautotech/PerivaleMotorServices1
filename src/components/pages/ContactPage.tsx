import { Contact } from '../Contact';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { Card } from '../ui/card';

export function ContactPage() {
  const openingHours = [
    { day: 'Monday', hours: '8:00 AM - 6:00 PM' },
    { day: 'Tuesday', hours: '8:00 AM - 6:00 PM' },
    { day: 'Wednesday', hours: '8:00 AM - 6:00 PM' },
    { day: 'Thursday', hours: '8:00 AM - 6:00 PM' },
    { day: 'Friday', hours: '8:00 AM - 6:00 PM' },
    { day: 'Saturday', hours: '9:00 AM - 4:00 PM' },
    { day: 'Sunday', hours: 'Closed' },
  ];

  const faqs = [
    {
      question: 'Do I need to book an appointment?',
      answer:
        'While we welcome walk-ins, we recommend booking an appointment to ensure minimal waiting time.',
    },
    {
      question: 'How long does an MOT take?',
      answer:
        'A standard MOT typically takes 45-60 minutes. We offer a while-you-wait service.',
    },
    {
      question: 'What payment methods do you accept?',
      answer:
        'We accept cash, all major credit/debit cards, and bank transfers.',
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-50 to-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-red-600 uppercase tracking-wide">Get In Touch</span>
            <h1 className="mt-2 text-4xl lg:text-5xl mb-6">
              Perivale Motor Services 1
            </h1>
            <p className="text-xl text-gray-600">
              Have a question or ready to book a service? We're here to help.
              Contact us today and experience professional automotive care.
            </p>
          </div>
        </div>
      </section>

      {/* Main Contact Section */}
      <Contact />

      {/* Opening Hours */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Opening Hours Card */}
            <Card className="p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                  <Clock className="h-6 w-6 text-red-600" />
                </div>
                <h2 className="text-2xl">Opening Hours</h2>
              </div>

              <div className="space-y-4">
                {openingHours.map((item, index) => (
                  <div
                    key={index}
                    className={`flex justify-between items-center py-3 border-b border-gray-200 last:border-0 ${item.day === 'Sunday' ? 'text-gray-400' : ''
                      }`}
                  >
                    <span className="font-medium">{item.day}</span>
                    <span>{item.hours}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-4 bg-red-50 rounded-lg">
                <p className="text-sm text-red-800">
                  <strong>Bank Holidays:</strong> Closed on all UK bank holidays.
                  Please call ahead to confirm opening times during holiday periods.
                </p>
              </div>
            </Card>

            {/* How to Find Us */}
            <Card className="p-8">
              <h2 className="text-2xl mb-6">How to Find Us</h2>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="h-6 w-6 text-red-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="mb-2">Address</h3>
                    <p className="text-gray-600">
                      67 Bideford Ave,<br />
                      Perivale, Greenford<br />
                      UB6 7PP, United Kingdom
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="h-6 w-6 text-red-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="mb-2">Phone</h3>
                    <a
                      href="tel:02031504243"
                      className="text-gray-600 hover:text-red-600 transition-colors"
                    >
                      02031504243
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail className="h-6 w-6 text-red-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="mb-2">Email</h3>
                    <a
                      href="mailto:perivalemotorservices1@gmail.com"
                      className="text-gray-600 hover:text-red-600 transition-colors"
                    >
                      perivalemotorservices1@gmail.com
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <h3 className="mb-4">Directions</h3>
                <p className="text-gray-600 mb-4">
                  We're conveniently located on Perivale Lane, easily accessible from the A40
                  and with free parking available on-site.
                </p>

                {/* ✅ Added Google Maps Directions Link */}
                <a
                  href="https://maps.app.goo.gl/SsZJzP372QqsagAE8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-red-600 hover:text-red-700 font-medium transition-colors"
                >
                  Get Directions on Google Maps →
                </a>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-red-600 uppercase tracking-wide">FAQ</span>
            <h2 className="mt-2 text-3xl lg:text-4xl mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-gray-600">
              Quick answers to common questions about our services.
            </p>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <Card key={index} className="p-6">
                <h3 className="mb-3 text-red-600">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </Card>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-gray-600 mb-4">
              Can't find the answer you're looking for?
            </p>
            <a href="tel:02031504243">
              <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg transition-colors">
                Call Us: 02031504243
              </button>
            </a>
          </div>
        </div>
      </section>

      {/* Emergency Contact CTA */}
      <section className="py-20 bg-gradient-to-br from-red-600 to-red-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl mb-4 text-white">
                Emergency Breakdown?
              </h2>
              <p className="text-xl text-red-100 mb-6">
                Need urgent assistance? Our team is ready to help.
                Call us immediately for emergency breakdown support.
              </p>
              <a href="tel:02031504243">
                <button className="bg-white text-red-600 hover:bg-gray-100 px-8 py-4 rounded-lg transition-colors inline-flex items-center gap-2">
                  <Phone className="h-5 w-5" />
                  Emergency Line: 02031504243
                </button>
              </a>
            </div>

            <Card className="p-8 bg-white/10 backdrop-blur border-white/20">
              <h3 className="mb-4 text-white">Quick Contact</h3>
              <div className="space-y-4 text-red-100">
                <p>📞 Phone: 02031504243</p>
                <p>📧 Email: perivalemotorservices1@gmail.com</p>
                <p>📍 Location: 67 Bideford Ave, Perivale, Greenford UB6 7PP, United Kingdom</p>
                <p>🕐 Mon-Fri: 8AM-6PM | Sat: 9AM-4PM</p>
              </div>
            </Card>
          </div>
        </div>
      </section>
    </>
  );
}
