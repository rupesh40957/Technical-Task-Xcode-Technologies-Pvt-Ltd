export default function MeetTheFounders() {
  return (
    <section className="bg-white py-20 px-6 border border-blue-200 rounded-xl">
      <div className="max-w-7xl mx-auto text-center">
        {/* Label */}
        <span className="inline-block bg-green-100 text-green-700 text-xs font-medium px-3 py-1 rounded-full uppercase tracking-wide mb-3">
          Our Team
        </span>

        {/* Title */}
        <h2 className="text-3xl font-bold text-gray-900">Meet the Founders</h2>
        <p className="text-sm text-gray-500 mt-1 mb-12">Vision-Driven. Execution-Focused.</p>

        {/* Founders */}
        <div className="grid md:grid-cols-2 gap-10 mb-12">
          {/* Founder 1 */}
          <div className="flex flex-col items-center">
            <div className="w-64 h-72 bg-yellow-400 rounded-lg overflow-hidden shadow-md mb-4">
              <img
                src="/img/founder1.png"
                alt="Mugundhan Sankar"
                className="object-cover w-full h-full"
              />
            </div>
            <h3 className="text-lg font-semibold text-gray-800">Mugundhan Sankar</h3>
            <p className="text-sm text-gray-500 mb-2">Founder & Managing Director</p>
            <p className="text-sm text-gray-600 max-w-sm">
              With 18+ years in logistics and operations, Mugundhan built ENTREX to redefine Indian ground transport with global standards and clean values. His vision continues to guide the company’s expansion and operational discipline.
            </p>
          </div>

          {/* Founder 2 */}
          <div className="flex flex-col items-center">
            <div className="w-64 h-72 bg-red-500 rounded-lg overflow-hidden shadow-md mb-4">
              <img
                src="/img/founder2.png"
                alt="Balaji A"
                className="object-cover w-full h-full"
              />
            </div>
            <h3 className="text-lg font-semibold text-gray-800">Balaji A</h3>
            <p className="text-sm text-gray-500 mb-2">Director – Strategy & Partnerships</p>
            <p className="text-sm text-gray-600 max-w-sm">
              Focused on client growth and digital transformation, Balaji leads ENTREX’s enterprise engagements, tech roadmap, and innovation-driven service model.
            </p>
          </div>
        </div>

        {/* Join Our Team Section */}
        <div className="bg-gray-100 px-6 py-10 rounded-xl flex flex-col md:flex-row justify-between items-center text-left gap-8">
          <h3 className="text-xl font-semibold text-gray-900">Join our team</h3>
          <p className="text-sm text-gray-600 max-w-md">
            We believe it takes great people to make a great product. That’s why we hire not only the perfect professional fits, but people who embody our company values.
          </p>
          <a
            href="#careers"
            className="text-blue-600 text-sm font-medium hover:underline flex items-center gap-1"
          >
            <span>Explore integrations</span>
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
