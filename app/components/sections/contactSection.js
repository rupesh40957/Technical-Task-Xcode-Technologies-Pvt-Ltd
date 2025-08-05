export default function ContactForm() {
  return (
    <section className="bg-[#f7f7f7] py-20 px-4">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-start">
        {/* Left Panel */}
        <div className="space-y-6">
          <h2 className="text-4xl font-bold text-black">Let’s Talk</h2>

          <div>
            <h4 className="text-lg font-semibold text-black">Email</h4>
            <p className="text-gray-800">bookings@entrex.in</p>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-black">Socials</h4>
            <ul className="space-y-1 text-black underline">
              <li><a href="#">Instagram</a></li>
              <li><a href="#">Twitter</a></li>
              <li><a href="#">Facebook</a></li>
            </ul>
          </div>
        </div>

        {/* Right Form */}
        <form className="space-y-6 w-full">
          <div>
            <label className="block text-sm font-medium text-black mb-1">Name</label>
            <input
              type="text"
              className="w-full px-4 py-2 bg-[#f3f3f3] border border-transparent focus:outline-none focus:ring-0"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-black mb-1">Email</label>
            <input
              type="email"
              className="w-full px-4 py-2 bg-[#f3f3f3] border border-transparent focus:outline-none focus:ring-0"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-black mb-1">
              What service are you interested in
            </label>
            <select className="w-full px-4 py-2 bg-[#f3f3f3] text-gray-500 border border-transparent focus:outline-none focus:ring-0">
              <option>Select project type</option>
              <option>Employee Transport</option>
              <option>Tour Packages</option>
              <option>Luxury Rentals</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-black mb-1">Budget</label>
            <select className="w-full px-4 py-2 bg-[#f3f3f3] text-gray-500 border border-transparent focus:outline-none focus:ring-0">
              <option>Select project budget</option>
              <option>₹10k - ₹50k</option>
              <option>₹50k - ₹1L</option>
              <option>₹1L+</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-black mb-1">Message</label>
            <textarea
              rows="5"
              className="w-full px-4 py-2 bg-[#f3f3f3] border border-transparent focus:outline-none focus:ring-0"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-black text-white font-semibold py-3 transition hover:opacity-90"
          >
            Submit
          </button>
        </form>
      </div>
    </section>
  );
}
