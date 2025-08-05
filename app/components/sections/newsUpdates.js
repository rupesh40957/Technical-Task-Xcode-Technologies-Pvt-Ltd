const articles = [
  {
    title: 'Surviving through tough times as a first time SaaS...',
    desc: 'Self-service data analytics software that lets you create visually appealing data visualizations and insightful dashboards in minutes.',
    tag: 'BUSINESS',
    tagColor: 'bg-orange-100 text-orange-600',
    image: '/img/news1.jpg',
    date: 'Oct 3',
    readTime: '7 min read',
  },
  {
    title: 'SaaS customer development and no-code prototypes',
    desc: 'Self-service data analytics software that lets you create visually appealing data visualizations and insightful dashboards in minutes.',
    tag: 'MARKETING',
    tagColor: 'bg-blue-100 text-blue-600',
    image: '/img/news2.jpg',
    date: 'Oct 3',
    readTime: '7 min read',
  },
  {
    title: 'Highnote Emerges from Stealth with $54 Million in ...',
    desc: 'Self-service data analytics software that lets you create visually appealing data visualizations and insightful dashboards in minutes.',
    tag: 'ANALYTICS',
    tagColor: 'bg-green-100 text-green-600',
    image: '/img/news3.jpg',
    date: 'Oct 3',
    readTime: '7 min read',
  },
];

export default function NewsUpdates() {
  return (
    <section className="bg-gray-50 py-20 px-4 text-gray-900">
      <div className="max-w-7xl mx-auto">
        {/* Title */}
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">News & Updates</h2>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {articles.map((article, idx) => (
            <div key={idx} className="bg-white rounded-xl shadow-sm hover:shadow-md transition overflow-hidden">
              <img src={article.image} alt={article.title} className="w-full h-48 object-cover" />
              <div className="p-5 space-y-2">
                <h3 className="text-md font-semibold">{article.title}</h3>
                <p className="text-sm text-gray-600">{article.desc}</p>
                <div className="flex justify-between items-center text-xs mt-3">
                  <span className={`px-2 py-1 rounded-full font-medium ${article.tagColor}`}>
                    {article.tag}
                  </span>
                  <span className="text-gray-400">
                    {article.date} · {article.readTime}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer link */}
        <div className="mt-10 text-center">
          <a
            href="#"
            className="text-blue-600 hover:underline text-sm font-medium inline-flex items-center gap-1"
          >
            View more articles →
          </a>
        </div>
      </div>
    </section>
  );
}
