const services = [
  {
    title: 'Employee Commute Solutions',
    desc: 'Daily transportation for corporate staff with fixed routes, real-time tracking, and punctual pickups.',
    image: '/img/service1.jpg',
  },
  {
    title: 'Executive Chauffeur Service',
    desc: 'Skilled, trained chauffeurs with luxury vehicles for directors, clients, and VIP executives.',
    image: '/img/service2.jpg',
  },
  {
    title: 'Event & Conference Travel',
    desc: 'Customized travel for business workshops, conferences, and corporate gatherings with end-to-end service.',
    image: '/img/service3.jpg',
  },
  {
    title: 'Airport Transfers',
    desc: 'Efficient drop-offs and pickups for bulk team members or individuals with real-time arrival syncing.',
    image: '/img/service4.jpg',
  },
  {
    title: 'Transport Desk Management',
    desc: 'On-demand desk management with 24×7 support for bookings, coordination, and escalations.',
    image: '/img/service5.jpg',
  },
];

export default function OurServices() {
  return (
    <section className="py-20 bg-white text-gray-900">
      <div className="max-w-7xl mx-auto px-4">
        {/* Title and Filters */}
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-3">Our Services</h2>
          <p className="text-sm text-gray-600">
            Premium travel solutions tailored for businesses and individuals across India.
          </p>

          {/* Filters */}
          <div className="mt-4 flex justify-center gap-4 text-sm">
            <button className="bg-orange-500 text-white px-4 py-1.5 rounded-full font-medium">
              Corporate Solutions
            </button>
            <button className="text-gray-700 hover:text-orange-500 font-medium">
              Personal / Retail Rides
            </button>
          </div>
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {services.map((service, idx) => (
            <div
              key={idx}
              className="relative overflow-hidden rounded-xl shadow hover:shadow-xl transition-all group"
            >
              {/* Image */}
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-56 object-cover transform group-hover:scale-105 transition duration-300"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent p-4 flex flex-col justify-end">
                <h4 className="text-white text-lg font-semibold">{service.title}</h4>
                <p className="text-gray-200 text-sm mt-1">{service.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
