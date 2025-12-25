import { Link } from "react-router";
import {
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaYoutube,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-primary text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About Section */}
          <div>
            <h3 className="text-2xl font-bold mb-4">🌸 Daisy Dale</h3>
            <p className="text-sm text-gray-300">
              Your trusted travel companion for exploring the natural beauty of
              Bangladesh. Book tickets, hotels, packages, and guides all in one
              place.
            </p>
            <div className="flex gap-4 mt-4">
              <a href="#" className="hover:text-secondary transition-colors">
                <FaFacebook className="text-2xl" />
              </a>
              <a href="#" className="hover:text-secondary transition-colors">
                <FaTwitter className="text-2xl" />
              </a>
              <a href="#" className="hover:text-secondary transition-colors">
                <FaInstagram className="text-2xl" />
              </a>
              <a href="#" className="hover:text-secondary transition-colors">
                <FaYoutube className="text-2xl" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-secondary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/tickets"
                  className="hover:text-secondary transition-colors"
                >
                  Book Tickets
                </Link>
              </li>
              <li>
                <Link
                  to="/hotels"
                  className="hover:text-secondary transition-colors"
                >
                  Hotels
                </Link>
              </li>
              <li>
                <Link
                  to="/packages"
                  className="hover:text-secondary transition-colors"
                >
                  Tour Packages
                </Link>
              </li>
              <li>
                <Link
                  to="/guides"
                  className="hover:text-secondary transition-colors"
                >
                  Tour Guides
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-lg font-bold mb-4">Support</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-secondary transition-colors">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-secondary transition-colors">
                  FAQs
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-secondary transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-secondary transition-colors">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-secondary transition-colors">
                  Cancellation Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-secondary transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <FaMapMarkerAlt className="text-secondary mt-1" />
                <span>123 Travel Street, Dhaka, Bangladesh</span>
              </li>
              <li className="flex items-center gap-2">
                <FaPhone className="text-secondary" />
                <span>+880 1234-567890</span>
              </li>
              <li className="flex items-center gap-2">
                <FaEnvelope className="text-secondary" />
                <span>info@daisydale.com</span>
              </li>
            </ul>
            <div className="mt-6">
              <h5 className="font-semibold mb-2">Newsletter</h5>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="input input-sm input-bordered flex-1 text-gray-800"
                />
                <button className="btn btn-secondary btn-sm text-white">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700">
        <div className="container mx-auto px-4 py-4">
          <p className="text-center text-sm text-gray-300">
            &copy; 2025 Daisy Dale. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
