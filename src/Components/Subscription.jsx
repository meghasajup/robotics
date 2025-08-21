import React from "react";
import BgImage from "../assets/bg.png";
import Robot from "../assets/robo.png";

const Subscription = () => {
    return (
        <section
            className="relative bg-cover bg-center text-white py-9 px-6 md:px-20 mt-36"
            style={{
                backgroundImage: `url(${BgImage})`,
            }}
        >
            {/* Robot Image */}
            <img
                src={Robot}
                alt="Robot"
                className="absolute -top-52 right-10 md:w-[320px] object-contain z-10"
            />

            {/* Content (Left Side) */}
            <div className="relative z-20 max-w-7xl mx-auto">
                <div className="max-w-xl">
                    <h2 className="text-3xl md:text-4xl font-extrabold leading-snug uppercase">
                        JOIN 5,000+ ROBOTICS PROFESSIONALS. <br />
                        GET TRENDS, NEWS & OFFERS.
                    </h2>

                    <div className="mt-6 flex flex-col sm:flex-row items-center gap-3">
                        {/* Email Input */}
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="w-full sm:w-2/3 px-4 py-3 border border-gray-400 bg-transparent text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-[#5C6CFF]"
                        />

                        {/* Subscribe Button */}
                        <button className="w-full sm:w-auto bg-[#5C6CFF] hover:bg-[#4b55e0] px-8 py-3 font-semibold uppercase transition">
                            SUBSCRIBE
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Subscription;
