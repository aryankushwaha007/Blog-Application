import { useState } from 'react';
import BlogForm from '../components/blog/BlogForm.jsx';
import { createBlog } from '../services/blogService.js';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const CreateBlogPage = () => {
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();
  const { token } = useAuth();

  const handleCreate = async (payload) => {
    setSubmitting(true);
    const res = await createBlog(payload, token);
    setSubmitting(false);
    if (res.success) navigate(`/blogs/${res.blog.slug || res.blog._id}`);
  };

  return (
    <section className="max-w-[1080px] mx-auto px-4 py-10 grid lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Create New Blog Post</h2>
        <div className="border border-gray-200 rounded-2xl p-5 bg-white shadow-sm">
          <BlogForm onSubmit={handleCreate} submitting={submitting} />
        </div>
      </div>
      <aside className="space-y-4">
        <div className="border border-gray-200 rounded-2xl p-4 bg-white">
          <h3 className="font-semibold text-gray-900 mb-2">Actions</h3>
          <p className="text-sm text-gray-600">Fill the form and click Save to publish immediately.</p>
        </div>
        <div className="border border-gray-200 rounded-2xl p-4 bg-white">
          <h3 className="font-semibold text-gray-900 mb-2">Tips</h3>
          <ul className="text-sm text-gray-600 list-disc pl-5 space-y-1">
            <li>Write a descriptive title</li>
            <li>Use paragraphs and headings</li>
            <li>Add tags for discoverability</li>
          </ul>
        </div>
      </aside>
    </section>
  );
};

export default CreateBlogPage;


