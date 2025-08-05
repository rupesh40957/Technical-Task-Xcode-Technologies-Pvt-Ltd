export default function WhyEntrex() {
  return (
    <section className="py-16 bg-white border-t border-blue-200 relative">
      <div className="max-w-7xl mx-auto px-4 text-center">
        {/* Heading */}
        <h2 className="text-4xl font-bold mb-2">
          Why <span className="text-orange-500">ENTREX</span>?
        </h2>
        <p className="text-gray-600 mb-12 text-sm md:text-base">
          Trusted by hundreds of travelers and corporates across India for a premium ride experience.
        </p>

        {/* Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-6 relative">
          {/* Left Column */}
          <div className="space-y-8 text-left">
            {/* Feature 1 */}
            <div>
              <div className="flex items-center gap-2 text-red-600 font-semibold text-sm md:text-base mb-1">
                <span className="text-xl">⭐</span> Premium Chauffeurs
              </div>
              <p className="text-xs md:text-sm text-gray-700 ml-7">
                All our drivers are handpicked, background-verified, professionally dressed, and trained for top-tier customer service.
              </p>
            </div>

            {/* Feature 2 */}
            <div>
              <div className="flex items-center gap-2 text-red-600 font-semibold text-sm md:text-base mb-1">
                <span className="text-xl">🚗</span> Well-Maintained Vehicles
              </div>
              <p className="text-xs md:text-sm text-gray-700 ml-7">
                Our fleet is serviced regularly, sanitized daily, and equipped with modern amenities for a smooth and safe ride.
              </p>
            </div>

            {/* Feature 3 */}
            <div>
              <div className="flex items-center gap-2 text-red-600 font-semibold text-sm md:text-base mb-1">
                <span className="text-xl">📍</span> Real-Time Tracking
              </div>
              <p className="text-xs md:text-sm text-gray-700 ml-7">
                We offer GPS-enabled rides so you—and your loved ones—can track your journey with full transparency.
              </p>
            </div>
          </div>

          {/* Center Car */}
          <div className="flex justify-center py-6 md:py-0">
            <img
              src="/img/car.png" // ⬅️ make sure image is placed at public/img/car.png
              alt="Entrex Car"
              className="w-64 md:w-80 object-contain"
            />
          </div>

          {/* Right Column */}
          <div className="space-y-8 text-left">
            {/* Feature 4 */}
            <div>
              <div className="flex items-center gap-2 text-red-600 font-semibold text-sm md:text-base mb-1">
                <span className="text-xl">💰</span> Transparent Pricing
              </div>
              <p className="text-xs md:text-sm text-gray-700 ml-7">
                No hidden charges. Transparent fare structure with real-time billing through our app.
              </p>
            </div>

            {/* Feature 5 */}
            <div>
              <div className="flex items-center gap-2 text-red-600 font-semibold text-sm md:text-base mb-1">
                <span className="text-xl">⏱️</span> Punctual & Reliable
              </div>
              <p className="text-xs md:text-sm text-gray-700 ml-7">
                Time is valuable. Our chauffeurs arrive ahead of schedule and follow optimized routes for timely arrivals.
              </p>
            </div>

            {/* Feature 6 */}
            <div>
              <div className="flex items-center gap-2 text-red-600 font-semibold text-sm md:text-base mb-1">
                <span className="text-xl">📞</span> 24×7 Dedicated Support
              </div>
              <p className="text-xs md:text-sm text-gray-700 ml-7">
                Our operations team is available around the clock to assist with bookings, changes, or emergencies.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
