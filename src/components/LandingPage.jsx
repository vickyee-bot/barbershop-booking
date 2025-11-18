import React from "react";
import { useApp } from "../contexts/AppContext";

const LandingPage = () => {
  const { dispatch } = useApp();

  const enterAsCustomer = () => {
    dispatch({
      type: "SET_USER",
      payload: {
        id: null,
        name: "Customer",
        role: "client",
      },
    });
    dispatch({ type: "SET_VIEW", payload: "client" });
  };

  const enterAsAdmin = () => {
    dispatch({
      type: "SET_USER",
      payload: {
        id: 1,
        name: "Administrator",
        email: "admin@barbershop.com",
        role: "admin",
      },
    });
    dispatch({ type: "SET_VIEW", payload: "admin" });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-sm fixed w-full top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center">
              <div className="text-3xl text-amber-600"></div>
              <h1 className="ml-3 text-2xl font-bold text-gray-900">
                MODERN BARBERSHOP
              </h1>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a
                href="#services"
                className="text-gray-700 hover:text-amber-600 font-medium"
              >
                Services
              </a>
              <a
                href="#about"
                className="text-gray-700 hover:text-amber-600 font-medium"
              >
                About
              </a>
              <a
                href="#news"
                className="text-gray-700 hover:text-amber-600 font-medium"
              >
                News
              </a>
              <button
                onClick={enterAsCustomer}
                className="bg-amber-600 text-black px-6 py-2 rounded-lg hover:bg-amber-700 font-medium"
              >
                Book Appointment
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-20 bg-gray-900 text-white relative overflow-hidden">
        {/* Background Image with Overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url(/hero.png)",
          }}
        ></div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="text-amber-400 font-semibold text-lg mb-4">
                GREETINGS FROM THE SKILLED BARBERS.
              </div>
              <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
                Precision
                <span className="text-amber-400 block">Cuts & Style</span>
              </h1>
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                Experience the perfect blend of traditional craftsmanship and
                modern grooming techniques. Our skilled barbers are dedicated to
                giving you the sharpest look in town.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={enterAsCustomer}
                  className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105"
                >
                  Book Your Appointment
                </button>
                <button className="border-2 border-white hover:bg-white hover:text-gray-900 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300">
                  View Services
                </button>
              </div>
            </div>

            {/* Image Side - Optional decorative element or remove if you want image as full background only */}
            <div className="relative">
              <div className="bg-amber-500/20 rounded-3xl overflow-hidden backdrop-blur-sm border border-amber-500/30 flex flex-col md:flex-row min-h-96">
                {/* Image Side - Increased size */}
                <div
                  className="md:w-4/5 h-64 md:h-auto bg-cover bg-center"
                  style={{
                    backgroundImage: "url(/image1.png)",
                  }}
                >
                  <div className="h-full flex items-center justify-center bg-black/30">
                    <div className="text-4xl text-amber-400"></div>
                  </div>
                </div>

                {/* Content Side - Increased padding and text size */}
                <div className="md:w-3/5 p-8 flex flex-col justify-center text-center md:text-left">
                  <h3 className="text-3xl font-bold mb-4 text-white">
                    Buzzworthy Hair Cutting & Styling Venue
                  </h3>
                  <p className="text-xl text-gray-200">
                    Where style meets precision in every cut
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Dive into a Complete Menu of Deluxe Services
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              From classic cuts to modern styles, we offer a full range of
              premium grooming services
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 - Classic Haircut */}
            <div className="bg-white rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 border border-gray-200 group">
              {/* Image Container */}
              <div className="h-56 overflow-hidden">
                <div
                  className="h-full bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
                  style={{
                    backgroundImage: "url(/haircut1.png)",
                  }}
                >
                  <div className="h-full flex items-end justify-start bg-gradient-to-t from-black/40 to-transparent p-4">
                    <div className="bg-amber-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      $35
                    </div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Classic Haircut
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  Traditional haircut with modern finishing touches and styling
                  advice
                </p>
                <button className="text-amber-600 font-semibold hover:text-amber-700 transition-colors">
                  Book Now →
                </button>
              </div>
            </div>

            {/* Card 2 - Beard Grooming */}
            <div className="bg-white rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 border border-gray-200 group">
              {/* Image Container */}
              <div className="h-56 overflow-hidden">
                <div
                  className="h-full bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
                  style={{
                    backgroundImage: "url(/haircut2.png)",
                  }}
                >
                  <div className="h-full flex items-end justify-start bg-gradient-to-t from-black/40 to-transparent p-4">
                    <div className="bg-amber-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      $25
                    </div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Beard Grooming
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  Precision beard trimming, shaping, and conditioning for the
                  perfect look
                </p>
                <button className="text-amber-600 font-semibold hover:text-amber-700 transition-colors">
                  Book Now →
                </button>
              </div>
            </div>

            {/* Card 3 - Royal Treatment */}
            <div className="bg-white rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 border border-gray-200 group">
              {/* Image Container */}
              <div className="h-56 overflow-hidden">
                <div
                  className="h-full bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
                  style={{
                    backgroundImage: "url(/haircut3.png)",
                  }}
                >
                  <div className="h-full flex items-end justify-start bg-gradient-to-t from-black/40 to-transparent p-4">
                    <div className="bg-amber-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      $65
                    </div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Royal Treatment
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  Complete grooming package with hot towel treatment and premium
                  products
                </p>
                <button className="text-amber-600 font-semibold hover:text-amber-700 transition-colors">
                  Book Now →
                </button>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <button
              onClick={enterAsCustomer}
              className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300"
            >
              View All Services & Book
            </button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-amber-400 mb-2">5K+</div>
              <div className="text-gray-300">Happy Clients</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-amber-400 mb-2">15+</div>
              <div className="text-gray-300">Expert Barbers</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-amber-400 mb-2">98%</div>
              <div className="text-gray-300">Satisfaction Rate</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-amber-400 mb-2">10+</div>
              <div className="text-gray-300">Years Experience</div>
            </div>
          </div>
        </div>
      </section>

      {/* News Section */}
      <section id="news" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Latest News & Articles
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Stay updated with the latest trends and insights from the world of
              grooming
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300">
              {/* Image Container */}
              <div className="h-56 overflow-hidden">
                <div
                  className="h-full bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
                  style={{
                    backgroundImage: "url(/image2.png)",
                  }}
                ></div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  2024 Hair Trends
                </h3>
                <p className="text-gray-600 mb-4">
                  Discover the latest hairstyle trends that are dominating this
                  year...
                </p>
                <button className="text-amber-600 font-semibold hover:text-amber-700">
                  Read More →
                </button>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300">
              {/* Image Container */}
              <div className="h-56 overflow-hidden">
                <div
                  className="h-full bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
                  style={{
                    backgroundImage: "url(/image3.png)",
                  }}
                ></div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  Beard Care Guide
                </h3>
                <p className="text-gray-600 mb-4">
                  Essential tips for maintaining a healthy and stylish beard
                  throughout the year...
                </p>
                <button className="text-amber-600 font-semibold hover:text-amber-700">
                  Read More →
                </button>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300">
              {/* Image Container */}
              <div className="h-56 overflow-hidden">
                <div
                  className="h-full bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
                  style={{
                    backgroundImage: "url(/image4.png)",
                  }}
                ></div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  Meet Our Barbers
                </h3>
                <p className="text-gray-600 mb-4">
                  Get to know the talented professionals behind your perfect
                  cuts and styles...
                </p>
                <button className="text-amber-600 font-semibold hover:text-amber-700">
                  Read More →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-amber-500 to-amber-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready for Your Transformation?
          </h2>
          <p className="text-xl text-amber-100 mb-8 max-w-2xl mx-auto">
            Book your appointment today and experience the difference that
            skilled barbers can make.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto">
            <div
              className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-8 hover:bg-white/20 transition-all duration-300 cursor-pointer group"
              onClick={enterAsCustomer}
            >
              <div className="text-6xl mb-4 group-hover:scale-110 transition-transform">
                👤
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">
                Book as Customer
              </h3>
              <p className="text-amber-100 mb-6">
                Schedule your grooming appointment in just a few clicks
              </p>
              <button className="w-full bg-white text-amber-600 py-3 px-6 rounded-lg hover:bg-gray-100 transition-colors font-semibold">
                Book Appointment
              </button>
            </div>

            <div
              className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-8 hover:bg-white/20 transition-all duration-300 cursor-pointer group"
              onClick={enterAsAdmin}
            >
              <div className="text-6xl mb-4 group-hover:scale-110 transition-transform">
                👨‍💼
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">
                Business Management
              </h3>
              <p className="text-amber-100 mb-6">
                Access the admin panel to manage barbershop operations
              </p>
              <button className="w-full bg-transparent border-2 border-white text-white py-3 px-6 rounded-lg hover:bg-white hover:text-amber-600 transition-colors font-semibold">
                Admin Panel
              </button>
            </div>
          </div>

          {/* Demo Info */}
          <div className="mt-8 p-4 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20 max-w-2xl mx-auto">
            <p className="text-sm text-amber-100">
              <strong>Demo Access:</strong> Use the Admin Panel to explore
              business management features. Customer booking requires no login -
              try it out!
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                {/* <div className="text-2xl text-amber-400 mr-2">💈</div> */}
                <h2 className="text-xl font-bold">MODERN BARBERSHOP</h2>
              </div>
              <p className="text-gray-400">
                Precision cuts and exceptional service for the modern gentleman.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Services</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Hair Cutting</li>
                <li>Beard Grooming</li>
                <li>Styling</li>
                <li>Treatments</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Contact</h3>
              <ul className="space-y-2 text-gray-400">
                <li>123 Barber Street</li>
                <li>City, State 12345</li>
                <li>(555) 123-4567</li>
                <li>hello@modernbarbershop.com</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Hours</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Mon-Fri: 9AM-7PM</li>
                <li>Saturday: 9AM-5PM</li>
                <li>Sunday: 10AM-4PM</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Modern Barbershop. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
