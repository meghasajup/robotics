import React from "react";
import { motion } from "framer-motion";
import BgImage from "../assets/bg2.png";
import Robot1 from "../assets/Robo1.png";
import Robot2 from "../assets/Robo3.png";
import Robot3 from "../assets/Robo2.png";
import Robo4 from "../assets/Robo4.png";
import Robo5 from "../assets/Robo5.jpg";
import CaseStudyBg from "../assets/sub2.png"
import CaseStudies from "../Components/CaseStudies";

const ProductAndService = () => {
  const products = [
    {
      id: 1,
      title: "Amy Deliverer",
      desc: "Efficient indoor delivery robot for cafes, clinics, and co-working spaces.",
      tags: ["CAFES", "CLINICS", "CO-WORKING SPACES"],
      highlights: ["Smart navigation", "Customer-friendly", "Easy deployment"],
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
      title: "D2 Delivery Robot",
      desc: "The long barrow was built on land previously inhabited in the Mesolithic period. It consisted of a s",
      tags: ["RESTAURANTS", "MALLS", "HOSPITALS"],
      highlights: ["Reliable navigation", "Easy branding", "High demand across UAE"],
      price: "4200 AED | Buy Now",
      image: Robo5,
    },
    {
      id: 4,
      title: "Alice Pro",
      desc: "Equipped with state-of-the-art navigation technology, this drone ensures timely delivery in congested areas, enhancing cu..",
      tags: ["CORPORATE RECEPTIONS", "EVENTS", "EXHIBITIONS"],
      highlights: ["Reliable navigation", "Easy branding", "High demand across UAE"],
      price: "4200 AED | Buy Now",
      image: Robot3,
    },
    {
      id: 5,
      title: "YOUIBOT L-Series (AMR)",
      desc: "Smart warehouse AMR with strong load capacity and precise navigation for logistics automation.",
      tags: ["WAREHOUSES", "FACTORIES", "LOGISTICS HUBS"],
      highlights: ["Reliable navigation", "High load capacity", "Customizable"],
      price: "4200 AED | Buy Now",
      image: Robo4,
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section
        className="relative h-screen w-full bg-black flex items-center justify-start overflow-hidden"
        style={{
          backgroundImage: `url(${BgImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Left Content */}
        <div className="max-w-3xl text-white px-6 md:px-20">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-2xl md:text-4xl font-bold leading-tight"
          >
            EMPOWERING BUSINESSES WITH CUTTING-EDGE ROBOTICS
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="mt-4 text-base md:text-lg text-gray-300"
          >
            From event attractions to industrial automation—Fortune Robotics
            delivers innovative robotic solutions for every need.
          </motion.p>
        </div>
      </section>

      {/* Products Section */}
      <section className="px-4 py-10 bg-white font-sans">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="flex justify-center gap-2 mb-8">
            <button className="px-5 py-2 border border-white text-white font-semibold bg-blue-600 transition">
              Our Products
            </button>
            <button className="px-5 py-2 border border-blue-600 text-blue-600 font-semibold transition">
              Request a Quote
            </button>
          </div>

          {/* Grid - top row 3 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.slice(0, 3).map((product) => (
              <motion.div
                key={product.id}
                className="bg-white shadow-md overflow-hidden text-left"
                whileHover={{ scale: 1.02 }}
              >
                {/* Image with tags */}
                <div className="relative w-full h-80">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-fit"
                  />
                  <div className="absolute bottom-2 left-2 flex flex-wrap gap-2">
                    {product.tags.map((tag, i) => (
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

          {/* Bottom row (2 cards, centered like Homepage) */}
          <div className="mt-6 flex justify-center gap-6 flex-wrap">
            {products.slice(3).map((product) => (
              <motion.div
                key={product.id}
                className="bg-white shadow-md overflow-hidden text-left w-full sm:w-80"
                whileHover={{ scale: 1.02 }}
              >
                {/* Image with tags */}
                <div className="relative w-full h-80">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-2 left-2 flex flex-wrap gap-2">
                    {product.tags.map((tag, i) => (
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
        </div>
      </section>



      {/* Case Studies */}
      <CaseStudies />
    </>
  );
};

export default ProductAndService;
