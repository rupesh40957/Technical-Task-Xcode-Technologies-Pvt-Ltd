"use client";
import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesHover, setServicesHover] = useState(false);

  const services = [
    { name: "Employee Transport", href: "/employee-transport" },
    { name: "Corporate Shuttle", href: "/corporate-shuttle" },
    { name: "Airport Transfers", href: "/airport-transfers" },
    { name: "Outstation Travel", href: "/outstation-travel" },
  ];

  return (
    <nav className="fixed top-0 w-full z-50">
      {/* Top Black Strip */}
      <div className="bg-white text-black text-sm py-1 px-4 flex justify-between items-center">
        <span>bookings@entrex.in</span>
        <div className="space-x-2 text-right">
          <span>+91 44 4953 0055</span> |
          <span>+91 98400 27990</span> |
          <span>+91 91767 81444</span>
        </div>
      </div>

      {/* Main Navbar */}
      <div className=" shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex-shrink-0">
              <Link href="/">
                <img
                  src="/logo.png" // replace with your actual logo file
                  alt="Entrex Logo"
                  className="h-10 w-auto"
                />
              </Link>
            </div>

            {/* Desktop Links */}
            <div className="hidden md:flex space-x-8 font-medium">
              <Link href="/about" className="hover:text-blue-600">
                About Us
              </Link>

              {/* Services Hover Menu */}
              <div
                className="relative"
                onMouseEnter={() => setServicesHover(true)}
                onMouseLeave={() => setServicesHover(false)}
              >
                <button className="hover:text-blue-600">Services</button>
                {servicesHover && (
                  <div className="absolute left-0 top-full mt-2 w-64 bg-white border shadow-lg p-4 grid grid-cols-1 gap-2">
                    {services.map((item, idx) => (
                      <Link
                        key={idx}
                        href={item.href}
                        className="hover:text-blue-600"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link href="/tour-packages" className="hover:text-blue-600">
                Tour Packages
              </Link>
              <Link href="/luxury-car-rentals" className="hover:text-blue-600">
                Luxury Car Rentals
              </Link>
              <Link href="/clients" className="hover:text-blue-600">
                Clients
              </Link>
              <Link href="/contact" className="hover:text-blue-600">
                Contact Us
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="text-gray-700 focus:outline-none text-2xl"
              >
                ☰
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {menuOpen && (
          <div className="md:hidden bg-white border-t shadow-md">
            <Link href="/about" className="block px-4 py-2 hover:bg-gray-100">
              About Us
            </Link>
            <details className="px-4 py-2">
              <summary className="cursor-pointer hover:text-blue-600">
                Services
              </summary>
              <div className="pl-4 mt-2 space-y-1">
                {services.map((item, idx) => (
                  <Link
                    key={idx}
                    href={item.href}
                    className="block hover:text-blue-600"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </details>
            <Link
              href="/tour-packages"
              className="block px-4 py-2 hover:bg-gray-100"
            >
              Tour Packages
            </Link>
            <Link
              href="/luxury-car-rentals"
              className="block px-4 py-2 hover:bg-gray-100"
            >
              Luxury Car Rentals
            </Link>
            <Link href="/clients" className="block px-4 py-2 hover:bg-gray-100">
              Clients
            </Link>
            <Link href="/contact" className="block px-4 py-2 hover:bg-gray-100">
              Contact Us
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
