import React from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import Sunil from "../assets/Sunil.png";
import DrHuda from '../assets/Dt.Huda.png';
import Nadeem from '../assets/Nadeem.png'

const testimonials = [
    {
        name: "Sunil Mehra, Operations Lead",
        company: "Emirates Logistic Tech",
        text: "YOUIBOT AMRs helped us automate transport inside our facility. Integration was smooth and the local support was top-notch.",
        rating: 4.9,
        img: Sunil,
    },
    {
        name: "Dr. Huda Karim",
        company: "Al Noor Hospital, Abu Dhabi",
        text: "Temi Robot has completely changed the way we manage patient interaction in our lobby. Visitors are impressed, and our team saves time.",
        rating: 5.0,
        img: DrHuda,
    },
    {
        name: "Nadeem Ali, Event Manager",
        company: "FusionX Events",
        text: "We rented Alice Pro for a corporate event in Dubai — it was a huge hit! Guests loved the interactive greetings and photo ops.",
        rating: 4.8,
        img: Nadeem,
    },
];

const TestimonialCard = ({ t }) => (
    <div className="bg-white shadow-lg min-w-[28rem] p-4 flex transition-transform duration-300">
        {/* Left Image */}
        <img
            src={t.img}
            alt={t.name}
            className="w-24 h-24 object-cover"
        />

        {/* Right Content */}
        <div className="ml-4 flex flex-col justify-between w-full">
            {/* Name amd Rating Row */}
            <div className="flex items-start justify-between">
                <div>
                    <h3 className="font-semibold text-gray-900">{t.name}</h3>
                    <p className="text-sm text-gray-500">{t.company}</p>
                </div>
                <div className="flex items-center text-yellow-500 ml-4">
                    <Star size={18} fill="currentColor" />
                    <span className="ml-1 font-semibold text-gray-800">{t.rating}</span>
                </div>
            </div>

            {/* Review */}
            <p className="text-gray-700 mt-2 text-sm leading-relaxed">{t.text}</p>
        </div>
    </div>
);

const WhatClientSays = () => {
    return (
        <div className="bg-white py-16 px-6">
            <h2 className="text-3xl font-bold text-center mb-2">
                WHAT OUR CLIENTS SAY
            </h2>
            <p className="text-center text-gray-600 mb-12">
                Real stories from businesses that transformed their operations with
                robotics.
            </p>

            <div className="space-y-10 overflow-hidden">
                {/* Row 1 */}
                <motion.div
                    className="flex space-x-6 flex-nowrap"
                    animate={{ x: ["0%", "-100%"] }}
                    transition={{
                        repeat: Infinity,
                        duration: 7,
                        ease: "linear",
                    }}
                >
                    {[...testimonials, ...testimonials].map((t, i) => (
                        <TestimonialCard key={i} t={t} />
                    ))}
                </motion.div>

                {/* Row 2 */}
                <motion.div
                    className="flex space-x-6 flex-nowrap"
                    animate={{ x: ["-100%", "0%"] }}
                    transition={{
                        repeat: Infinity,
                        duration: 7,
                        ease: "linear",
                    }}
                >
                    {[...testimonials, ...testimonials].map((t, i) => (
                        <TestimonialCard key={i} t={t} />
                    ))}
                </motion.div>
            </div>
        </div>
    );
};

export default WhatClientSays;
