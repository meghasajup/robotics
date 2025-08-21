import React from "react";
import { motion } from "framer-motion";
import BackgroundImg from "../assets/BackgroundImg.png";
import WhoWeAre from "../Components/WhoWeAre";
import Robot1 from "../assets/Robo5.png";
import Robot2 from "../assets/Robo3.png";
import Robot3 from "../assets/Robo2.png";
import WhatClientSays from "../Components/WhatClientSays";
import Subscription from "../Components/Subscription";

const Homepage = () => {
  const products = [
    {
      id: 1,
      title: "D2 Delivery Robot",
      desc: "The long barrow was built on land previously inhabited in the Mesolithic period. It consisted of a s",
      tags: ["RESTAURANTS", "MALLS", "HOSPITALS"],
      highlights: ["Reliable navigation", "Easy branding", "High demand across UAE"],
      price: "4200 AED | Buy Now",
      image: Robot1,
    },
    {
      id: 2,
      title: "Temi Robot",
      desc: "This innovative trash disposal solution is designed to minimize waste in urban areas, promoting recycling and reducing l.",
      tags: ["HEALTHCARE", "OFFICES", "RETAIL SHOWROOMS"],
      highlights: ["Reliable navigation", "Easy branding", "High demand across UAE"],
      price: "4200 AED | Buy Now",
      image: Robot2,
    },
    {
      id: 3,
      title: "Alice Pro",
      desc: "Equipped with state-of-the-art navigation technology, this drone ensures timely delivery in congested areas, enhancing cu..",
      tags: ["CORPORATE RECEPTIONS", "EVENTS", "EXHIBITIONS"],
      highlights: ["Reliable navigation", "Easy branding", "High demand across UAE"],
      price: "4200 AED | Buy Now",
      image: Robot3,
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center text-center px-6 overflow-hidden">
        <img
          src={BackgroundImg}
          alt="Hero Background"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0  bg-opacity-60"></div>

        <motion.div
          className="relative z-10 max-w-4xl text-white"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <motion.h1
            className="text-2xl md:text-5xl lg:text-6xl font-extrabold leading-tight"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            SHAPING THE FUTURE WITH <br />
            INTELLIGENT MACHINES
          </motion.h1>

          <motion.p
            className="mt-4 text-sm md:text-lg lg:text-xl font-medium tracking-wide"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            INNOVATIVE SERVICE & INDUSTRIAL ROBOTS FOR DELIVERY, ASSISTANCE, AND AUTOMATION.
          </motion.p>

          <motion.div
            className="mt-8 flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.8 }}
          >
            <button className="px-4 py-1 bg-transparent border border-white text-white font-semibold hover:bg-white hover:text-black transition">
              Request a Quote
            </button>
            <button className="px-4 py-1 bg-gradient-to-r from-blue-500 to-blue-700 text-white font-semibold hover:opacity-90 transition">
              Buy Now
            </button>
          </motion.div>
        </motion.div>
      </section>



      {/* Who We Are Section */}
      <WhoWeAre />



      {/* Our Products Section */}
      <section className="px-4 py-7 bg-white font-sans">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="flex justify-center gap-2 mb-8">
            <button className="px-3 py-1 border border-blue-600">
              <button className="px-5 py-2 border border-white text-white font-semibold bg-blue-600 transition">
                Our Products
              </button>
              <button className="px-5 py-2 border border-white text-blue-600 font-semibold transition">
                Request a Quote
              </button>
            </button>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <motion.div
                key={product.id}
                className="bg-white shadow-md overflow-hidden text-left"
                whileHover={{ scale: 1.02 }}
              >
                {/* Image with tags overlay */}
                <div className="relative w-full h-80">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-2 left-1 flex flex-wrap gap-2">
                    {product.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="bg-blue-600 text-white text-xs px-1 py-0 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Content */}
                <div className="p-3">
                  <h3 className="font-bold text-base">{product.title}</h3>
                  <p className="text-xs text-gray-600 mt-1 line-clamp-2">
                    {product.desc}
                  </p>

                  <div className="mt-3">
                    <h4 className="font-semibold text-sm">Key Highlights:</h4>
                    <ul className="text-xs text-gray-600 mt-1 list-disc list-inside space-y-1">
                      {product.highlights.map((h, i) => (
                        <li key={i}>{h}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Price Button */}
                  <button className="mt-3 w-full bg-blue-600 text-white font-semibold py-2 text-sm hover:bg-blue-700 transition">
                    {product.price}
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* View All */}
          <div className="mt-8 text-center">
            <button className="px-6 py-2 border border-blue-600 text-blue-600 font-semibold hover:bg-blue-600 hover:text-white transition rounded">
              View All
            </button>
          </div>
        </div>
      </section>



      {/* Robot Rentals Section */}
      <section className="px-4 py-7 bg-white font-sans">
        <div className="max-w-5xl mx-auto">
          {/* Heading */}
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-4xl font-extrabold mb-3">
              FLEXIBLE ROBOT RENTALS FOR EVENTS, BUSINESSES & MORE
            </h2>
            <p className="text-gray-700 max-w-2xl mx-auto">
              From smart assistants to delivery bots, Fortune Robotics offers UAE-wide rental services with local support and setup.
            </p>
          </div>

          {/* Rental Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                id: 1,
                title: "YOUIBOT L-Series (AMR)",
                desc: "The long barrow was built on land previously inhabited in the Mesolithic period. It consisted of a s",
                tags: ["WAREHOUSES", "FACTORIES", "LOGISTICS HUBS"],
                highlights: ["Reliable navigation", "Easy branding", "High demand across UAE"],
                image: Robot1,
              },
              {
                id: 2,
                title: "Amy Deliverer",
                desc: "This innovative trash disposal solution is designed to minimize waste in urban areas, promoting recycling and reducing l.",
                tags: ["CAFES", "CLINICS", "CO-WORKING SPACES"],
                highlights: ["Reliable navigation", "Easy branding", "High demand across UAE"],
                image: Robot2,
              },
              {
                id: 3,
                title: "D2 Delivery Robot",
                desc: "The long barrow was built on land previously inhabited in the Mesolithic period. It consisted of a s",
                tags: ["RESTAURANTS", "MALLS", "HOSPITALS"],
                highlights: ["Reliable navigation", "Easy branding", "High demand across UAE"],
                image: Robot3,
              },
            ].map((robot) => (
              <motion.div
                key={robot.id}
                className="bg-white shadow-md overflow-hidden text-left"
                whileHover={{ scale: 1.02 }}
              >
                {/* Image and Tags */}
                <div className="relative w-full h-80">
                  <img
                    src={robot.image}
                    alt={robot.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-2 left-2 flex flex-wrap gap-2">
                    {robot.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="bg-blue-600 text-white text-xs px-2 py-1 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Content */}
                <div className="p-3">
                  <h3 className="font-bold text-base">{robot.title}</h3>
                  <p className="text-xs text-gray-600 mt-1 line-clamp-2">
                    {robot.desc}
                  </p>

                  <div className="mt-3">
                    <h4 className="font-semibold text-sm">Key Highlights:</h4>
                    <ul className="text-xs text-gray-600 mt-1 list-disc list-inside space-y-1">
                      {robot.highlights.map((h, i) => (
                        <li key={i}>{h}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Rent Button */}
                  <button className="mt-3 w-full bg-blue-600 text-white font-semibold py-2 text-sm hover:bg-blue-700 transition">
                    Rent Now
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* View All */}
          <div className="mt-8 text-center">
            <button className="px-6 py-2 border border-blue-600 text-blue-600 font-semibold hover:bg-blue-600 hover:text-white transition rounded">
              View All
            </button>
          </div>
        </div>
      </section>



      {/* What Client Says Section */}
      <WhatClientSays />

      {/* Subscription */}
      <Subscription />
    </>
  );
};

export default Homepage;
