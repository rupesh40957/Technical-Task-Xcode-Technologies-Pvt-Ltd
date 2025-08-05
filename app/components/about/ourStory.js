export default function OurStory() {
  return (
    <section className="bg-white py-20 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-12">
        {/* Logo */}
        <div className="flex justify-center">
             <img
          src="/img/ourstory.png"
          alt="Entrex Logo"
          className="w-60 md:w-72 object-contain"
        />
        </div>

        {/* Text Block */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-red-600 mb-4">
            Our Story
          </h2>
          <p className="text-gray-700 text-base leading-relaxed mb-4">
            Founded in 2015 with a mission to transform business travel in India, ENTREX
            started as a small operation in Chennai focused on consistent, premium chauffeur
            service. Over the years, we’ve evolved into a pan-India enterprise mobility partner;
            serving MNCs, diplomats, international consultants, and expats with personalized
            care and operational excellence.
          </p>
          <p className="text-gray-700 text-base leading-relaxed">
            We don’t just move people. We manage experiences — using technology, compliance,
            and hospitality to create seamless journeys across cities and states.
          </p>
        </div>
      </div>
    </section>
  );
}
