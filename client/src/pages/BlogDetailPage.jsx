import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { getBlog, deleteBlog } from '../services/blogService.js';
import { useAuth } from '../context/AuthContext.jsx';

const BlogDetailPage = () => {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { user, token } = useAuth();

  useEffect(() => {
    const load = async () => {
      const res = await getBlog(id);
      if (res.success) setBlog(res.blog);
      setLoading(false);
    };
    load();
  }, [id]);

  const handleDelete = async () => {
    if (!token) return;
    const res = await deleteBlog(id, token);
    if (res.success) navigate('/blogs');
  };

  if (loading) return <section className="max-w-[960px] mx-auto px-4 py-8 text-gray-600">Loading…</section>;
  if (!blog) return <section className="max-w-[960px] mx-auto px-4 py-8 text-gray-600">Not found</section>;

  const isAuthor = user && blog.author && user.id === blog.author._id;

  return (
    <section className="max-w-[760px] mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-2 tracking-tight">{blog.title}</h1>
        <p className="text-sm text-gray-500">By {blog.author?.name || 'Unknown'} • {new Date(blog.createdAt).toLocaleString()}</p>
      </div>
      {blog.image && (
        <div className="mb-8 rounded-2xl overflow-hidden border border-gray-200">
          <img src={blog.image} alt="cover" className="w-full max-h-[420px] object-cover" />
        </div>
      )}
      <article className="prose prose-lg max-w-none">
        <p className="whitespace-pre-wrap">{blog.content}</p>
      </article>
      {isAuthor && (
        <div className="mt-8 flex gap-3">
          <Link to={`/blogs/${blog.slug || blog._id}/edit`} className="px-4 py-2 rounded-md bg-gray-900 text-white hover:bg-gray-800">Edit</Link>
          <button onClick={handleDelete} className="px-4 py-2 rounded-md border border-red-300 text-red-700 hover:bg-red-50">Delete</button>
        </div>
      )}
    </section>
  );
};

export default BlogDetailPage;


