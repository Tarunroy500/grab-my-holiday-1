import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { MapPin, Phone, Mail } from "lucide-react";

const ContactUs = () => {
  const contactInfo = [
    {
      icon: <MapPin className="h-12 w-12" />,
      title: "ADDRESS LOCATION",
      details: [
        "Shop No.15 Rishipuram, Phase -1",
        "Near SBI ATM Barkheda",
        "Bhopal, Madhya Pradesh, Pin- 462022",
      ],
    },
    {
      icon: <Phone className="h-12 w-12" />,
      title: "PHONE NUMBER",
      details: ["+91 9669990992", "+91 9111 45577", "+91 96690 99994", "+91 96690 77774"],
    },
    {
      icon: <Mail className="h-12 w-12" />,
      title: "EMAIL ADDRESS",
      details: ["info@grabmyholiday.com", "contact@grabmyholiday.com"],
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero Section with Background Image */}
        <section className="relative h-[300px] sm:h-[400px] lg:h-[450px] bg-cover bg-center bg-no-repeat overflow-hidden"
          style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=450&fit=crop')`,
          }}
        >
          <div className="relative z-10 h-full flex items-center justify-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white text-center">CONTACT US</h1>
          </div>
        </section>

        {/* Contact Information Cards */}
        <section className="py-12 sm:py-20 bg-white">
          <div className="container">
            <div className="grid md:grid-cols-3 gap-8">
              {contactInfo.map((info, index) => (
                <div key={index} className="text-center p-8 rounded-lg border border-gray-200 hover:shadow-lg transition-shadow">
                  <div className="flex justify-center mb-6 text-red-500">
                    {info.icon}
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-4">{info.title}</h3>
                  <div className="space-y-2">
                    {info.details.map((detail, i) => (
                      <p key={i} className="text-muted-foreground text-sm">
                        {detail}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Form Section */}
        <section className="py-12 sm:py-20 bg-gray-50">
          <div className="container">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
              Send Us a Message
            </h2>
            <div className="max-w-2xl mx-auto">
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      placeholder="Your Name"
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-accent focus:outline-none transition"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="your@email.com"
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-accent focus:outline-none transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    placeholder="+91 "
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-accent focus:outline-none transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    placeholder="How can we help you?"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-accent focus:outline-none transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">
                    Message
                  </label>
                  <textarea
                    rows={5}
                    placeholder="Your message here..."
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-accent focus:outline-none transition resize-none"
                  ></textarea>
                </div>

                <button type="submit" className="btn-cta w-full py-3">
                  SEND MESSAGE
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* Map Section - Coming Soon */}
        <section className="py-12 sm:py-20 bg-white">
          <div className="container">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4 text-center">
              REACH & CONTACT US!
            </h2>
            <div className="mt-12">
              <div className="w-full h-96 bg-gradient-to-br from-gray-300 to-gray-400 rounded-xl flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">🗺️</div>
                  <h3 className="text-3xl font-bold text-gray-700 mb-2">COMING SOON</h3>
                  <p className="text-gray-600 text-lg">Interactive map location will be available soon</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Contact Info Banner */}
        <section className="py-12 sm:py-16 bg-gradient-to-r from-red-500 to-red-600">
          <div className="container">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div className="text-white">
                <div className="text-4xl font-bold mb-2">24/7</div>
                <p className="text-red-100">Customer Support Available</p>
              </div>
              <div className="text-white">
                <div className="text-4xl font-bold mb-2">100+</div>
                <p className="text-red-100">Satisfied Customers</p>
              </div>
              <div className="text-white">
                <div className="text-4xl font-bold mb-2">15+</div>
                <p className="text-red-100">Years Experience</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ContactUs;
