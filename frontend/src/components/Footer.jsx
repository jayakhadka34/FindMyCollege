import React from "react";
import {
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 mt-20">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">

        {/* Brand */}
        <div>
          <h2 className="text-xl font-bold text-white">FindMyCollege</h2>
          <p className="mt-3 text-sm text-gray-400">
            Helping students discover the best TU colleges with accurate info
            and trusted guidance.
          </p>

          {/* Social Icons */}
          <div className="flex items-center gap-4 mt-4">
            <a className="hover:text-indigo-400 transition" href="#">
              <Facebook size={20} />
            </a>
            <a className="hover:text-indigo-400 transition" href="#">
              <Instagram size={20} />
            </a>
            <a className="hover:text-indigo-400 transition" href="#">
              <Linkedin size={20} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-semibold text-lg">Quick Links</h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a href="#services" className="hover:text-indigo-400 transition">
                Services
              </a>
            </li>
            <li>
              <a href="#destinations" className="hover:text-indigo-400 transition">
                Top Colleges
              </a>
            </li>
            <li>
              <a href="#testimonials" className="hover:text-indigo-400 transition">
                Student Reviews
              </a>
            </li>
            <li>
              <a href="/login" className="hover:text-indigo-400 transition">
                Login
              </a>
            </li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="text-white font-semibold text-lg">Support</h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a href="#" className="hover:text-indigo-400 transition">
                Help Center
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-indigo-400 transition">
                FAQs
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-indigo-400 transition">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-indigo-400 transition">
                Terms & Conditions
              </a>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-white font-semibold text-lg">Contact Us</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-center gap-3">
              <MapPin size={18} className="text-indigo-400" />
              <span>Kathmandu, Nepal</span>
            </li>

            <li className="flex items-center gap-3">
              <Phone size={18} className="text-indigo-400" />
              <span>+977 9800000000</span>
            </li>

            <li className="flex items-center gap-3">
              <Mail size={18} className="text-indigo-400" />
              <span>support@findmycollege.com</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="text-center mt-10 border-t border-gray-700 pt-6">
        <p className="text-gray-500 text-sm">
          © {new Date().getFullYear()} FindMyCollege. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
