import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
} from "react-icons/fa";
import { MdCall, MdEmail, MdLocationOn } from "react-icons/md";
import logo from "../assets/logo.png"; 

const Footer = () => {
  return (
    <footer className="bg-white text-gray-800 px-10 py-14">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Logo & Description */}
        <div>
          <img src={logo} alt="Fortune Robotics" className="h-14 mb-5" />
          <p className="text-[15px] font-medium leading-relaxed text-gray-700 max-w-xs">
            At Fortune Robotics, we're redefining automation across hospitality,
            healthcare, logistics, and corporate industries.
          </p>
        </div>

        {/* Links */}
        <div className="flex flex-col space-y-3 text-[15px] font-medium">
          <a href="#" className="hover:text-black transition">
            Our Products
          </a>
          <a href="#" className="hover:text-black transition">
            Research
          </a>
          <a href="#" className="hover:text-black transition">
            Blog
          </a>
          <a href="#" className="hover:text-black transition">
            Contact us
          </a>
        </div>

        {/* Contact Info */}
        <div className="space-y-4 text-[15px] font-medium">
          <p className="flex items-center space-x-3">
            <MdCall className="text-xl" /> <span>+91 12345 6789</span>
          </p>
          <p className="flex items-center space-x-3">
            <MdEmail className="text-xl" /> <span>robo@gmail.com</span>
          </p>
          <p className="flex items-start space-x-3">
            <MdLocationOn className="text-xl mt-1" />
            <span>
              3517 W. Gray St. Utica, Pennsylvania <br /> 57867
            </span>
          </p>
          <p className="flex items-start space-x-3">
            <MdLocationOn className="text-xl mt-1" />
            <span>
              4517 Washington Ave. Manchester, <br /> Kentucky 39495
            </span>
          </p>
        </div>

        {/* Social Media */}
        <div>
          <h4 className="font-semibold text-[15px] mb-4">Follow us</h4>
          <div className="flex space-x-5">
            {[FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn].map(
              (Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="bg-black text-white p-2.5 rounded-full hover:bg-gray-700 transition"
                >
                  <Icon size={18} />
                </a>
              )
            )}
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-200 mt-12 pt-6 text-center text-xs text-gray-500">
        Copyright © 2025 Lunar Enterprises All rights Reserved
      </div>
    </footer>
  );
};

export default Footer;
