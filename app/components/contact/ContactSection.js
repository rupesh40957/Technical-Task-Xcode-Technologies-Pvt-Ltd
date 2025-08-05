// ContactSection.jsx
export default function ContactSection() {
  return (
    <section className="bg-white py-32 px-4 md:px-10">
      <p className="text-sm text-gray-500">Get Started</p>
      <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mt-2">
        Get in touch with us. <br />
        We're here to assist you.
      </h2>

      {/* Form */}
      <form className="mt-10 grid gap-6 max-w-4xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            type="text"
            placeholder="Your Name"
            className="border-b border-gray-300 py-2 px-1 outline-none focus:border-black"
          />
          <input
            type="email"
            placeholder="Email Address"
            className="border-b border-gray-300 py-2 px-1 outline-none focus:border-black"
          />
          <input
            type="text"
            placeholder="Phone Number (optional)"
            className="border-b border-gray-300 py-2 px-1 outline-none focus:border-black"
          />
        </div>

        <textarea
          rows={4}
          placeholder="Message"
          className="border-b border-gray-300 py-2 px-1 outline-none focus:border-black"
        />

        <button
          type="submit"
          className="bg-gradient-to-r from-red-500 to-orange-400 text-white py-2 px-6 rounded-full w-fit"
        >
          Leave us a Message →
        </button>
      </form>

      {/* Optional Social Icons */}
      <div className="absolute top-10 right-6 space-y-3 hidden md:block">
        <button className="w-8 h-8 border rounded-full flex items-center justify-center">↑</button>
        <button className="w-8 h-8 border rounded-full flex items-center justify-center">⨀</button>
        <button className="w-8 h-8 border rounded-full flex items-center justify-center">↓</button>
      </div>
    </section>
  );
}
