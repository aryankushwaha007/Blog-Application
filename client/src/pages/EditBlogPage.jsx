import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import BlogForm from '../components/blog/BlogForm.jsx';
import { getBlog, updateBlog } from '../services/blogService.js';
import { useAuth } from '../context/AuthContext.jsx';

const EditBlogPage = () => {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const { token } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const load = async () => {
      const res = await getBlog(id);
      if (res.success) setBlog(res.blog);
    };
    load();
  }, [id]);

  const handleUpdate = async (payload) => {
    setSubmitting(true);
    const res = await updateBlog(id, payload, token);
    setSubmitting(false);
    if (res.success) navigate(`/blogs/${res.blog.slug || id}`);
  };

  if (!blog) return <section className="container">Loading…</section>;

  return (
    <section className="container narrow">
      <h2>Edit Blog</h2>
      <BlogForm initial={blog} onSubmit={handleUpdate} submitting={submitting} />
    </section>
  );
};

export default EditBlogPage;


