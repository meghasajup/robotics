import React from "react";
import { motion } from "framer-motion";
import CaseStudyBg from "../assets/sub2.png";
import HandImg from "../assets/hand.png";

const CaseStudies = () => {
  return (
    <section
      className="relative w-full flex items-center justify-center text-white overflow-hidden"
      style={{
        backgroundImage: `url(${CaseStudyBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Wrapper for content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-start px-6 md:px-16 py-16">
        
        {/* Left Text Content */}
        <div className="max-w-lg text-left">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-2xl md:text-4xl font-extrabold mb-4"
          >
            OUR CASE STUDIES
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-sm md:text-lg mb-3 text-gray-100"
          >
            Explore how our robotics solutions have transformed industries —
            delivering efficiency, innovation, and measurable success.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-sm md:text-base mb-4 text-gray-200"
          >
            At Fortune Robotics, every project is a story of innovation meeting
            impact. From hospitality and retail to events and education, our
            robots have been deployed to solve real challenges, enhance customer
            experience, and drive business growth.
          </motion.p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mt-2 px-6 py-3 bg-white text-blue-600 font-semibold rounded shadow-md hover:bg-gray-200 transition"
          >
            Explore Case Studies
          </motion.button>
        </div>
      </div>

      {/* Right Hand Image (absolute) */}
      <motion.div
        initial={{ opacity: 0, x: 80 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        className="absolute right-4 md:right-16 bottom-0 z-0"
      >
        <img
          src={HandImg}
          alt="Robotic Hand"
          className="w-[380px] md:w-[420px] lg:w-[500px] object-contain"
        />
      </motion.div>
    </section>
  );
};

export default CaseStudies;
