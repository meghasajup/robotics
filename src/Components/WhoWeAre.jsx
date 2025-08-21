import React from "react";
import Robo1 from "../assets/Robo1.png";
import Robo2 from "../assets/Robo2.png";
import Robo3 from "../assets/Robo3.png";
import Robo4 from "../assets/Robo4.png";

const WhoWeAre = () => {
    return (
        <section className="py-16 bg-white font-sans">
            <div className="max-w-5xl mx-auto px-6 md:px-20">
                {/* Title */}
                <div className="text-center mb-10">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                        WHO WE ARE
                    </h2>
                    <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
                        Empowering businesses in the UAE and beyond with intelligent service
                        & industrial robots designed for the future.
                    </p>
                </div>

                {/* Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                    {/* Left Side */}
                    <div className="space-y-6 text-gray-700 leading-relaxed">
                        <p>
                            At <span className="font-bold">Fortune Robotics</span>, we're
                            redefining automation across hospitality, healthcare, logistics, and
                            corporate industries. Headquartered in Dubai, our solutions combine
                            global innovation with local support — offering both purchase and
                            rental options tailored to business needs.
                        </p>
                        <p>
                            To revolutionize service and industrial sectors by making advanced
                            robotics accessible, adaptable, and efficient — empowering
                            businesses to thrive in the age of automation.
                        </p>
                        <p>
                            To become the Middle East's most trusted robotics partner by leading
                            in innovation, research, and customer-focused solutions.
                        </p>
                    </div>

                    {/* Right Side */}
                    <div className="grid grid-cols-2 gap-4">
                        <img
                            src={Robo1}
                            alt="Robot 1"
                            className="w-full h-48 object-cover rounded-lg shadow-md hover:scale-105 transition-transform"
                        />
                        <img
                            src={Robo2}
                            alt="Robot 2"
                            className="w-full h-48 object-cover rounded-lg shadow-md hover:scale-105 transition-transform"
                        />
                        <img
                            src={Robo3}
                            alt="Robot 3"
                            className="w-full h-48 object-cover rounded-lg shadow-md hover:scale-105 transition-transform"
                        />
                        <img
                            src={Robo4}
                            alt="Robot 4"
                            className="w-full h-48 object-cover rounded-lg shadow-md hover:scale-105 transition-transform"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhoWeAre;
