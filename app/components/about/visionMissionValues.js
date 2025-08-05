export default function VisionMissionValues() {
  return (
    <section className="bg-white py-20 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Vision */}
        <div className="border border-orange-200 rounded-xl p-6 shadow-sm hover:shadow-md transition">
          <div className="flex justify-center mb-4">
            <img
              src="/img/icon-vision.png"
              alt="Vision"
              className="w-12 h-12 object-contain"
            />
          </div>
          <h3 className="text-lg font-semibold text-gray-800 text-center mb-2">Our Vision</h3>
          <p className="text-gray-600 text-sm text-center leading-relaxed mb-4">
            To become the most trusted and technologically advanced ground mobility partner for corporates and expats.
          </p>
          <div className="flex flex-col gap-2 items-center">
            <span className="px-4 py-1 bg-gray-100 text-sm rounded-full">
              Setting new standards in service
            </span>
            <span className="px-4 py-1 bg-gray-100 text-sm rounded-full">
              Expanding with smart, scalable systems
            </span>
            <span className="px-4 py-1 bg-gray-100 text-sm rounded-full">
              Earning trust through consistency
            </span>
          </div>
        </div>

        {/* Mission */}
        <div className="border border-orange-200 rounded-xl p-6 shadow-sm hover:shadow-md transition">
          <div className="flex justify-center mb-4">
            <img
              src="/img/icon-mission.png"
              alt="Mission"
              className="w-12 h-12 object-contain"
            />
          </div>
          <h3 className="text-lg font-semibold text-gray-800 text-center mb-2">Our Mission</h3>
          <p className="text-gray-600 text-sm text-center leading-relaxed mb-4">
            To deliver consistent, secure, and high-quality chauffeur-driven experiences through:
          </p>
          <div className="flex flex-col gap-2 items-center">
            <span className="px-4 py-1 bg-gray-100 text-sm rounded-full">
              Verified professionals
            </span>
            <span className="px-4 py-1 bg-gray-100 text-sm rounded-full">
              A modern, compliant fleet
            </span>
            <span className="px-4 py-1 bg-gray-100 text-sm rounded-full">
              Tech-first approach to mobility and safety
            </span>
          </div>
        </div>

        {/* Core Values */}
        <div className="border border-orange-200 rounded-xl p-6 shadow-sm hover:shadow-md transition">
          <div className="flex justify-center items-center gap-2 mb-4">
            <img
              src="/img/icon-values.png"
              alt="Core Values"
              className="w-10 h-10 object-contain"
            />
            <span className="bg-orange-100 text-orange-600 text-xs font-semibold px-2 py-0.5 rounded-full uppercase tracking-wide">
              Our Values
            </span>
          </div>
          <h3 className="text-lg font-semibold text-gray-800 text-center mb-2">Our Core Values</h3>
          <p className="text-gray-600 text-sm text-center leading-relaxed mb-4">
            We operate with principles that drive excellence in every journey.
          </p>
          <div className="flex flex-col gap-2 items-center">
            <span className="px-4 py-1 bg-gray-100 text-sm rounded-full">
              Lead with integrity and professionalism
            </span>
            <span className="px-4 py-1 bg-gray-100 text-sm rounded-full">
              Prioritize safety, transparency, and reliability
            </span>
            <span className="px-4 py-1 bg-gray-100 text-sm rounded-full">
              Embrace innovation to improve every ride
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
