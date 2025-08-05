// WhatWeOffer.jsx
import {
  Briefcase,
  Plane,
  Users,
  Globe,
  BarChart,
  Smartphone,
} from 'lucide-react';

const services = [
  {
    icon: <Briefcase size={20} />,
    title: 'Executive Chauffeur Services',
    desc: 'Discreet, professional chauffeurs for directors, VPs, and senior leadership.',
    color: 'bg-sky-100 text-sky-600',
  },
  {
    icon: <Plane size={20} />,
    title: 'Airport Transfers',
    desc: 'Punctual pickups and drop-offs with live flight tracking and zero waiting time.',
    color: 'bg-yellow-100 text-yellow-600',
  },
  {
    icon: <Users size={20} />,
    title: 'Employee Commute Programs',
    desc: 'Safe, app-tracked transportation for staff with route optimization and rostering.',
    color: 'bg-orange-100 text-orange-600',
  },
  {
    icon: <Globe size={20} />,
    title: 'Expat & Guest Handling',
    desc: 'Hospitality-trained chauffeurs and multilingual support for global visitors and delegations.',
    color: 'bg-purple-100 text-purple-600',
  },
  {
    icon: <BarChart size={20} />,
    title: 'Centralized Billing & MIS Reports',
    desc: 'Transparent invoicing with detailed ride history, analytics, and summaries.',
    color: 'bg-cyan-100 text-cyan-600',
  },
  {
    icon: <Smartphone size={20} />,
    title: 'App-Based Booking & Trip Management',
    desc: 'Real-time tracking, instant booking, and secure ride monitoring via our platform.',
    color: 'bg-yellow-100 text-yellow-600',
  },
];

export default function WhatWeOffer() {
  return (
    <section className="py-20 px-4 md:px-10 bg-white text-center">
      <h2 className="text-3xl md:text-4xl font-bold mb-4">What We Offer</h2>
      <p className="text-sm md:text-base text-gray-500 max-w-2xl mx-auto mb-12">
        Our services are designed to simplify business mobility while delivering
        consistent, comfortable, and compliant ground transportation.
      </p>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto text-left">
        {services.map((item, index) => (
          <div key={index} className="flex gap-4 items-start">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center ${item.color}`}
            >
              {item.icon}
            </div>
            <div>
              <h4 className="font-semibold text-sm mb-1">{item.title}</h4>
              <p className="text-gray-500 text-sm">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
