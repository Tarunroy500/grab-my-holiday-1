import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { Headphones, Key, Flag, Car, CheckSquare, Users } from "lucide-react";

const AboutUs = () => {
  const services = [
    {
      icon: <Headphones className="h-12 w-12" />,
      title: "VALUE FOR MONEY",
      description: "We're Grab My Holiday & Tours and we're always looking for ways to give our customers the best deals and packages. Our goal is to give our clients the most amazing tours experience possible and make sure they're as happy as possible.",
    },
    {
      icon: <Key className="h-12 w-12" />,
      title: "HOTEL & LODGE RESERVATIONS",
      description: "We undertake hotel & lodge reservations in all mp on behalf of our customers at discounted rates.",
    },
    {
      icon: <Flag className="h-12 w-12" />,
      title: "SAFETY FIRST",
      description: "For us the safety and security of our clients. We make sure all the elements that we curate for your trip are as per your expectations and follow safety standards.",
    },
    {
      icon: <Car className="h-12 w-12" />,
      title: "TRANSPORT & CAR HIRE",
      description: "We provide the best facilities and services at reasonable prices with utmost liabilities and satisfaction. We have connections with the entire MP/CG/MH/UP as well as customers' needs and required places in India.",
    },
    {
      icon: <CheckSquare className="h-12 w-12" />,
      title: "ITINERARY PLANNING TOUR PACKAGING",
      description: "We provide Itinerary during the journey like points of halt, hotel, time taken between two points, meal plans, activities, attractions to visit etc. apart from arrival and departure points and check-in check-out.",
    },
    {
      icon: <Users className="h-12 w-12" />,
      title: "BEST TOUR GUIDES",
      description: "Take advantage of your vacation and gain access to all the necessary information with the assistance of expert guides. These guides provide an opportunity to explore the MP local places to the full extent.",
    },
  ];

  const tours = [
    "Customized tours",
    "Corporate tours",
    "Adventure holidays",
    "Escorted group tour",
    "Educational tours",
    "Honeymoon packages",
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative h-[300px] sm:h-[400px] bg-gradient-to-b from-black/40 to-black/20 overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 400"><rect fill="%23374151" width="1200" height="400"/></svg>')`,
            }}
          ></div>
          <div className="relative z-10 h-full flex items-center justify-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white text-center">ABOUT US</h1>
          </div>
        </section>

        {/* Company Overview */}
        <section className="py-12 sm:py-20 bg-white">
          <div className="container grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div>
              <div className="aspect-video bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl"></div>
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4">
                GRAB MY HOLIDAY & TOURS
              </h2>
              <h3 className="text-xl font-bold text-accent mb-4">OVERVIEW :</h3>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                One of the most well-known and most trusted company in central India. The company is managed by an innovative team of professionals who have vast experience in the tourism industry and are able to fulfill the requirements of the customers.
              </p>
              <h3 className="text-xl font-bold text-foreground mb-4">Our Motto :</h3>
              <p className="text-muted-foreground leading-relaxed">
                The motto of our company is to deliver excellent quality services to our clients. To make our customers' journeys memorable and enjoyable, we give them personal attention and time.
              </p>
            </div>
          </div>
        </section>

        {/* Our Tours */}
        <section className="py-12 sm:py-20 bg-gray-50">
          <div className="container">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-12">OUR TOURS :</h2>
            <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-start">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {tours.map((tour) => (
                  <div key={tour} className="flex items-center gap-3">
                    <div className="h-2 w-2 rounded-full bg-accent shrink-0"></div>
                    <span className="text-muted-foreground">{tour}</span>
                  </div>
                ))}
              </div>
              <div className="bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl h-64"></div>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-12 sm:py-20 bg-white">
          <div className="container">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">
              OUR SERVICES
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <div key={index} className="text-center p-6 rounded-lg hover:shadow-lg transition-shadow">
                  <div className="flex justify-center mb-4 text-accent">
                    {service.icon}
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-3">{service.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-12 sm:py-20 bg-gradient-to-r from-blue-600 to-blue-800">
          <div className="container">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-8">Why Choose Grab My Holiday?</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <ul className="space-y-4">
                  {[
                    "Expert and experienced team of professionals",
                    "Competitive and affordable pricing",
                    "Customized tour packages",
                    "24/7 customer support",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-white">
                      <div className="h-6 w-6 rounded-full bg-accent flex items-center justify-center shrink-0 mt-0.5">
                        <span className="text-white font-bold text-sm">✓</span>
                      </div>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <ul className="space-y-4">
                  {[
                    "Best quality accommodation and transportation",
                    "Safety and security guaranteed",
                    "Hassle-free booking process",
                    "Unforgettable travel experiences",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-white">
                      <div className="h-6 w-6 rounded-full bg-accent flex items-center justify-center shrink-0 mt-0.5">
                        <span className="text-white font-bold text-sm">✓</span>
                      </div>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default AboutUs;
