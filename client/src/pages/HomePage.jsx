import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { listBlogs } from '../services/blogService.js';

const HeroCard = ({ img, title, to }) => (
  <div className="rounded-2xl bg-white shadow-sm border border-gray-200 overflow-hidden">
    {to ? (
      <Link to={to}><img src={img} alt="" className="w-full h-36 object-cover" /></Link>
    ) : (
      <img src={img} alt="" className="w-full h-36 object-cover" />
    )}
    <div className="p-4">
      <h3 className="text-sm font-semibold text-gray-900 mb-2 line-clamp-2">
        {to ? <Link to={to} className="hover:underline">{title}</Link> : title}
      </h3>
      <div className="flex gap-2">
        {to ? (
          <Link to={to} className="text-xs px-2 py-1 rounded-md bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100">Read</Link>
        ) : (
          <span className="text-xs px-2 py-1 rounded-md bg-blue-50 text-blue-700 border border-blue-200">Read</span>
        )}
        <span className="text-xs px-2 py-1 rounded-md bg-gray-50 text-gray-700 border border-gray-200">Bookmark</span>
      </div>
    </div>
  </div>
);

const HomePage = () => {
  const [latest, setLatest] = useState([]);

  useEffect(() => {
    const load = async () => {
      const res = await listBlogs(1, 4, '');
      if (res.success) setLatest(res.items || []);
    };
    load();
  }, []);

  return (
  <section className="bg-gray-50">
    <div className="max-w-[1200px] mx-auto px-4 py-10">
      {/* Hero */}
      <div className="relative overflow-hidden rounded-3xl border border-gray-200">
        <img src="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?q=80&w=2000&auto=format&fit=crop" alt="hero" className="w-full h-[320px] object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/30 to-transparent" />
        <div className="absolute inset-y-0 left-0 p-8 sm:p-12 flex flex-col justify-center text-white max-w-xl">
          <p className="uppercase tracking-wider text-xs opacity-90">Blog App</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight">Explore New Ideas</h1>
          <p className="mt-3 text-white/90">Read thoughtful articles or share your own—modern, fast, and delightful on any device.</p>
          <div className="mt-5 flex gap-3">
            <Link to="/blogs" className="px-5 py-2.5 rounded-md bg-white text-gray-900 hover:bg-gray-100">Browse Articles</Link>
            <Link to="/blogs/create" className="px-5 py-2.5 rounded-md border border-white/70 text-white hover:bg-white/10">Write a Post</Link>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="mt-8 flex flex-wrap items-center gap-2">
        {['All','Technology','Lifestyle','Productivity','Design','Travel'].map((c) => (
          <span key={c} className="text-xs px-3 py-1.5 rounded-full bg-white border border-gray-200 text-gray-700 hover:bg-gray-100 cursor-default">{c}</span>
        ))}
      </div>

      {/* Featured (from latest if available, else placeholders) */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-5">
        {(latest.length ? latest : [
          { _id: '1', title: '10 Tips for Remote Work', image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1200&auto=format&fit=crop', slug: null },
          { _id: '2', title: 'Mindfulness for Daily Life', image: 'https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?q=80&w=1200&auto=format&fit=crop', slug: null },
          { _id: '3', title: 'Creative Productivity', image: 'https://images.unsplash.com/photo-1529336953121-ad6b1d2d42a4?q=80&w=1200&auto=format&fit=crop', slug: null },
        ]).map((b) => (
          <HeroCard key={b._id} img={b.image} title={b.title} to={b.slug ? `/blogs/${b.slug}` : undefined} />
        ))}
      </div>

      {/* Latest preview */}
      <div className="mt-10">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">Latest articles</h2>
          <Link to="/blogs" className="text-sm text-gray-700 hover:text-gray-900">View all →</Link>
        </div>
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {latest.map((b) => (
            <div key={b._id} className="rounded-2xl border border-gray-200 bg-white overflow-hidden shadow-sm">
              <Link to={`/blogs/${b.slug || b._id}`}>
                <div className="h-32 bg-gray-100">
                  {b.image && <img src={b.image} alt="" className="w-full h-32 object-cover" />}
                </div>
              </Link>
              <div className="p-4">
                <p className="text-sm font-semibold text-gray-900 line-clamp-2">
                  <Link to={`/blogs/${b.slug || b._id}`} className="hover:underline">{b.title}</Link>
                </p>
                <p className="text-xs text-gray-500 mt-1">By {b.author?.name || 'Unknown'}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Newsletter */}
      <div className="mt-12 rounded-2xl border border-gray-200 bg-white p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900">Get the best stories in your inbox</h3>
          <p className="text-sm text-gray-600">No spam. Only hand‑picked articles periodically.</p>
        </div>
        <form className="flex w-full sm:w-auto gap-2">
          <input className="flex-1 sm:w-72 border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900/10 focus:border-gray-500" placeholder="you@example.com" />
          <button className="px-4 py-2 rounded-md bg-gray-900 text-white hover:bg-gray-800">Subscribe</button>
        </form>
      </div>
    </div>
  </section>
)};

export default HomePage;


