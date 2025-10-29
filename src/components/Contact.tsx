import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Card } from './ui/card';

export function Contact() {
  const contactInfo = [
    {
      icon: MapPin,
      title: 'Address',
      details: ['67 Bideford Ave', 'Perivale, Greenford', 'UB6 7PP, United Kingdom'],
    },
    {
      icon: Phone,
      title: 'Phone',
      details: ['02031504243 ', 'Mon-Sat: 8am-6pm'],
    },
    {
      icon: Mail,
      title: 'Email',
      details: ['perivalemotorservices1@gmail.com', 'We reply within 24 hours'],
    },
    {
      icon: Clock,
      title: 'Opening Hours',
      details: ['Mon-Fri: 8:00 AM - 6:00 PM', 'Sat: 9:00 AM - 4:00 PM', 'Sun: Closed'],
    },
  ];

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-red-600 uppercase tracking-wide">Contact Us</span>
          <h2 className="mt-2 text-3xl lg:text-4xl">
            Get In Touch
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Have a question or ready to book a service? We're here to help.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {contactInfo.map((info, index) => {
            const Icon = info.icon;
            return (
              <Card key={index} className="p-6 text-center hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon className="h-5 w-5 sm:h-6 sm:w-6 text-red-600" />
                </div>
                <h3 className="mb-3 text-sm sm:text-base">{info.title}</h3>
                {info.details.map((detail, idx) => (
                  <p key={idx} className="text-gray-600 text-xs sm:text-sm">
                    {detail}
                  </p>
                ))}
              </Card>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="p-8">
            <h3 className="mb-6">Send Us a Message</h3>
            <form className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="firstName" className="block mb-2 text-sm">
                    First Name
                  </label>
                  <Input id="firstName" placeholder="John" />
                </div>
                <div>
                  <label htmlFor="lastName" className="block mb-2 text-sm">
                    Last Name
                  </label>
                  <Input id="lastName" placeholder="Doe" />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block mb-2 text-sm">
                  Email Address
                </label>
                <Input id="email" type="email" placeholder="john@example.com" />
              </div>

              <div>
                <label htmlFor="phone" className="block mb-2 text-sm">
                  Phone Number
                </label>
                <Input id="phone" type="tel" placeholder="02031504243" />
              </div>

              <div>
                <label htmlFor="service" className="block mb-2 text-sm">
                  Service Required
                </label>
                <Input id="service" placeholder="e.g., MOT, Full Service, Repair" />
              </div>

              <div>
                <label htmlFor="message" className="block mb-2 text-sm">
                  Message
                </label>
                <Textarea
                  id="message"
                  placeholder="Tell us about your requirements..."
                  rows={4}
                />
              </div>

              <Button className="w-full bg-red-600 hover:bg-red-700 text-white">
                Send Message
              </Button>
            </form>
          </Card>

          {/* Map */}
          <div className="space-y-6">
            <Card className="p-6">
              <h3 className="mb-4">Find Us</h3>
              <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d175.32791304117595!2d-0.3179952119421915!3d51.53678683407569!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48761388ab53b675%3A0xdc77abc60dd3a36f!2sPerivale%20Motor%20Services!5e1!3m2!1sen!2sus!4v1761642567800!5m2!1sen!2sus"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Perivale Motor Services Location"
                />
              </div>

            </Card>

            <Card className="p-6 bg-red-600 text-white">
              <h3 className="mb-4 text-white">Emergency Breakdown?</h3>
              <p className="mb-4">
                For urgent assistance or emergency breakdown recovery, call us immediately.
              </p>
              <a href="tel:02031504243">
                <Button className="w-full bg-black hover:bg-gray-900 text-white">
                  <Phone className="h-4 w-4 mr-2" />
                  Call Now: 02031504243
                </Button>
              </a>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
