import { Mail, Phone, MapPin } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl mb-4">Get in Touch</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Interested in acquiring a piece or learning more about our artists? We'd love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl mb-6">Visit Us</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="text-gray-600 flex-shrink-0" size={24} />
                  <div>
                    <p className="text-gray-700">123 Art District Avenue</p>
                    <p className="text-gray-700">New York, NY 10001</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Phone className="text-gray-600 flex-shrink-0" size={24} />
                  <p className="text-gray-700">+1 (555) 123-4567</p>
                </div>
                <div className="flex items-center gap-4">
                  <Mail className="text-gray-600 flex-shrink-0" size={24} />
                  <p className="text-gray-700">hello@artisangallery.com</p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xl mb-4">Gallery Hours</h3>
              <div className="text-gray-700 space-y-2">
                <p>Tuesday - Friday: 10:00 AM - 6:00 PM</p>
                <p>Saturday - Sunday: 11:00 AM - 5:00 PM</p>
                <p>Monday: Closed</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8">
            <form className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-gray-700 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  className="w-full px-4 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-900"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full px-4 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-900"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-gray-700 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  className="w-full px-4 py-2 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-900 resize-none"
                  placeholder="Tell us about your interest..."
                />
              </div>
              <button
                type="submit"
                className="w-full bg-gray-900 text-white px-6 py-3 hover:bg-gray-800 transition-colors"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
