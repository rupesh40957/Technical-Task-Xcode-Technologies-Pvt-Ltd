const provisions = [
  { name: 'Water bottle', icon: '🚰' },
  { name: 'Newspaper', icon: '📰' },
  { name: 'Tissue Paper pouch', icon: '🧻' },
  { name: 'Cookies', icon: '🍪' },
  { name: 'Writing tab & Pen', icon: '🖊️' },
  { name: 'Ice Box (Based on request)', icon: '🧊' },
  { name: 'Fire Extinguisher Kit', icon: '🧯' },
  { name: 'Perfume', icon: '🌸' },
  { name: 'Hand-phone Charger', icon: '🔌' },
  { name: 'GPS Tracking', icon: '📍' },
  { name: 'Umbrella', icon: '☔' },
  { name: 'Torch Light', icon: '🔦' },
  { name: 'First Aid Kit', icon: '🩺' },
];

export default function InCarProvisions() {
  return (
    <section className="bg-gray-50 py-20 text-center">
      <div className="max-w-6xl mx-auto px-4">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold mb-2">In-car Provisions</h2>
        <p className="text-gray-600 mb-10 text-sm md:text-base">
          Every ENTREX ride comes with thoughtful in-car provisions to ensure your comfort, safety, and satisfaction.
        </p>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5 mb-10">
          {provisions.map((item, idx) => (
            <div
              key={idx}
              className="bg-white border border-gray-200 rounded-lg p-4 flex flex-col items-center shadow-sm hover:shadow-md transition"
            >
              <div className="text-3xl mb-2">{item.icon}</div>
              <p className="text-sm font-medium text-gray-800">{item.name}</p>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-full font-semibold transition">
          Book Your Journey Now
        </button>
        <img src="/img/carpe.png" alt="CTA Image"  />
      </div>
    </section>
  );
}
