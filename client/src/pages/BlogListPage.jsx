import { useEffect, useState } from 'react';
import BlogCard from '../components/blog/BlogCard.jsx';
import { listBlogs } from '../services/blogService.js';

const BlogListPage = () => {
  const [blogs, setBlogs] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [q, setQ] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchBlogs = async (p = 1, query = '') => {
    setLoading(true);
    const res = await listBlogs(p, 10, query);
    if (res.success) {
      setBlogs(res.items);
      setTotalPages(res.totalPages || 1);
      setPage(res.page || p);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchBlogs(1, '');
  }, []);

  return (
    <section className="max-w-[1080px] mx-auto px-4 py-10">
      <h2 className="text-3xl font-extrabold text-gray-900 mb-6 tracking-tight">Blogs</h2>
      <div className="flex gap-2 mb-6">
        <input placeholder="Search…" value={q} onChange={(e) => setQ(e.target.value)} className="flex-1 border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900/10 focus:border-gray-500" />
        <button onClick={() => fetchBlogs(1, q)} className="px-4 py-2 rounded-md bg-gray-900 text-white hover:bg-gray-800">Search</button>
      </div>
      {loading ? (
        <p className="text-gray-600">Loading…</p>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogs.map((b) => (
              <BlogCard key={b._id} blog={b} />
            ))}
          </div>
          <div className="mt-6 flex items-center justify-center gap-3">
            <button disabled={page <= 1} onClick={() => fetchBlogs(page - 1, q)} className="px-3 py-1.5 rounded-md border border-gray-300 disabled:opacity-50">Prev</button>
            <span className="text-sm text-gray-700">Page {page} of {totalPages}</span>
            <button disabled={page >= totalPages} onClick={() => fetchBlogs(page + 1, q)} className="px-3 py-1.5 rounded-md border border-gray-300 disabled:opacity-50">Next</button>
          </div>
        </>
      )}
    </section>
  );
};

export default BlogListPage;


