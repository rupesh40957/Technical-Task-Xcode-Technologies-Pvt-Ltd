export default function TestimonialsSection() {
  return (
    <section className="bg-white py-20 px-6">
      <div className="max-w-6xl mx-auto text-center">
        {/* Header */}
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-12">
          What Our Clients Say
        </h2>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Testimonial 1 */}
          <div className="border rounded-xl p-6 shadow-sm hover:shadow-md transition text-left">
            <p className="text-yellow-500 mb-2">★★★★★</p>
            <p className="text-sm text-gray-700 mb-4">
              "Reliable, courteous, and always on time. ENTREX is more than a transport provider—they're our mobility partner."
            </p>
            <div className="flex items-center gap-3">
              <img src="/img/client1.jpg" alt="Karan Jivraj" className="w-9 h-9 rounded-full" />
              <div>
                <p className="text-xs font-semibold">Karan Jivraj</p>
                <p className="text-xs text-gray-500">Cricket Broadcaster, Mumbai</p>
              </div>
            </div>
          </div>

          {/* Testimonial 2 */}
          <div className="border rounded-xl p-6 shadow-sm hover:shadow-md transition text-left">
            <p className="text-yellow-500 mb-2">★★★★★</p>
            <p className="text-sm text-gray-700 mb-4">
              "As an expat, I felt completely at ease with ENTREX. Every ride was smooth, safe, and incredibly professional."
            </p>
            <div className="flex items-center gap-3">
              <img src="/img/client2.jpg" alt="Sarah Pillai" className="w-9 h-9 rounded-full" />
              <div>
                <p className="text-xs font-semibold">Sarah Pillai</p>
                <p className="text-xs text-gray-500">Finance Coach, Bangalore</p>
              </div>
            </div>
          </div>

          {/* Testimonial 3 */}
          <div className="border rounded-xl p-6 shadow-sm hover:shadow-md transition text-left">
            <p className="text-yellow-500 mb-2">★★★★★</p>
            <p className="text-sm text-gray-700 mb-4">
              "Best football I've used in a while. My entire team now orders from here — reliable and affordable."
            </p>
            <div className="flex items-center gap-3">
              <img src="/img/client3.jpg" alt="Arvind Nair" className="w-9 h-9 rounded-full" />
              <div>
                <p className="text-xs font-semibold">Arvind Nair</p>
                <p className="text-xs text-gray-500">National Football Coach, Delhi</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
