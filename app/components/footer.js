import { Mail, Phone, Facebook, Twitter, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t pt-16 text-sm text-gray-700">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Logo & About */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <img src="./logo.png" alt="Entrex Logo" className="h-8" />
            {/* <span className="text-xl font-semibold text-black">Entrex</span> */}
          </div>
          <p className="text-gray-600 leading-relaxed text-[15px]">
            We are one of the leading Travel operators in South India with our registered office at Madipakkam,
            Chennai. We serve leading corporate clients in Chennai and Bangalore regions.
          </p>
        </div>

        {/* Company Links */}
        <div>
          <h4 className="text-base font-semibold text-black mb-3">Company</h4>
          <ul className="space-y-2 text-gray-600">
            <li><a href="#" className="hover:text-black">Home</a></li>
            <li><a href="#" className="hover:text-black">About</a></li>
            <li><a href="#" className="hover:text-black">Services</a></li>
            <li><a href="#" className="hover:text-black">Contact</a></li>
            <li><a href="#" className="hover:text-black">Compliance Control</a></li>
            <li><a href="#" className="hover:text-black">Security Control</a></li>
          </ul>
        </div>

        {/* Tours Links */}
        <div>
          <h4 className="text-base font-semibold text-black mb-3">Tours</h4>
          <ul className="space-y-2 text-gray-600">
            <li><a href="#" className="hover:text-black">Sales software</a></li>
            <li><a href="#" className="hover:text-black">Features</a></li>
            <li><a href="#" className="hover:text-black">Privacy and security</a></li>
            <li><a href="#" className="hover:text-black">Marketplace</a></li>
            <li><a href="#" className="hover:text-black">Status</a></li>
            <li><a href="#" className="hover:text-black">API</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-base font-semibold text-black mb-3">Contact</h4>
          <address className="not-italic text-gray-600 leading-relaxed mb-4 text-[15px]">
            ASK Towers 1st floor, 183–184, 3rd Main Rd,<br />
            Sri Sai Nagar, Thoraipakkam, Tamil Nadu 600096
          </address>
          <div className="flex items-center gap-2 mb-2 text-gray-700">
            <Mail className="w-4 h-4 text-gray-500" />
            <a href="mailto:bookings@entrex.in" className="hover:underline">
              bookings@entrex.in
            </a>
          </div>
          <div className="flex items-center gap-2 text-gray-700">
            <Phone className="w-4 h-4 text-gray-500" />
            <a href="tel:+914449530055" className="hover:underline">
              +91 44 4953 0055
            </a>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t mt-12 pt-6 pb-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 space-y-4 md:space-y-0">
          {/* Legal */}
          <div className="space-x-4 text-center md:text-left">
            <span>© 2025 Entrex. All rights reserved.</span>
            <a href="#" className="hover:text-black">Terms of Service</a>
            <a href="#" className="hover:text-black">Privacy Policy</a>
            <a href="#" className="hover:text-black">Cookies</a>
          </div>

          {/* Social Icons */}
          <div className="flex space-x-4 text-gray-500">
            <a href="#" className="hover:text-black transition"><Twitter className="w-4 h-4" /></a>
            <a href="#" className="hover:text-black transition"><Facebook className="w-4 h-4" /></a>
            <a href="#" className="hover:text-black transition"><Linkedin className="w-4 h-4" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
