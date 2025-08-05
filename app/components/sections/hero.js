import React from "react";

export default function HeroSection() {
  return (
    <section
      className="relative bg-cover bg-center min-h-screen flex items-center"
      style={{
       backgroundImage: "url('/img/meeting.jpg')"

      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-40"></div>

      {/* Content Wrapper */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
        {/* Text Content */}
        <div className="text-white space-y-6">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Premium Chauffeur Services for Every Journey
          </h1>
          <p className="text-lg">
            From corporate travel to airport transfers, ENTREX ensures a safe,
            punctual, and comfortable ride—every time.
          </p>
          <div className="flex gap-8 mt-6 text-sm">
            <div>
              <strong className="block text-lg">Verified</strong> Chauffeurs
            </div>
            <div>
              <strong className="block text-lg">Real-time</strong> Tracking
            </div>
            <div>
              <strong className="block text-lg">24×7</strong> Support
            </div>
          </div>
          <button className="bg-orange-500 hover:bg-orange-600 text-white font-medium px-6 py-3 mt-6 rounded-full">
            Call Us Now
          </button>
        </div>

        {/* Form */}
        <div className="bg-gradient-to-br from-orange-500 to-yellow-400 bg-opacity-90 p-6 rounded-2xl shadow-lg w-full max-w-md text-white">
          <h3 className="text-xl font-semibold mb-4">
            Book Your Ride Instantly
          </h3>
          <form className="space-y-3 text-sm">
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Full Name"
                className="w-1/2 px-4 py-2 rounded bg-white text-black"
              />
              <input
                type="text"
                placeholder="Phone Number"
                className="w-1/2 px-4 py-2 rounded bg-white text-black"
              />
            </div>
            <input
              type="email"
              placeholder="Email Address"
              className="w-full px-4 py-2 rounded bg-white text-black"
            />
            <div className="flex gap-2">
              <input
                type="date"
                className="w-1/2 px-4 py-2 rounded bg-white text-black"
              />
              <input
                type="time"
                className="w-1/2 px-4 py-2 rounded bg-white text-black"
              />
            </div>
            <div className="flex gap-2">
              <select className="w-1/2 px-4 py-2 rounded bg-white text-black">
                <option>Adults</option>
                <option>1</option>
                <option>2</option>
                <option>3+</option>
              </select>
              <select className="w-1/2 px-4 py-2 rounded bg-white text-black">
                <option>Children</option>
                <option>0</option>
                <option>1</option>
                <option>2+</option>
              </select>
            </div>
            <textarea
              placeholder="Message"
              className="w-full px-4 py-2 rounded bg-white text-black"
              rows="3"
            />
            <div className="flex justify-between gap-4">
              <button
                type="reset"
                className="w-1/2 bg-white text-black rounded py-2 font-semibold"
              >
                RESET
              </button>
              <button
                type="submit"
                className="w-1/2 bg-black text-white rounded py-2 font-semibold"
              >
                LET’S BOOK NOW
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
