import { useState } from 'react';

const BlogForm = ({ initial = {}, onSubmit, submitting }) => {
  const [title, setTitle] = useState(initial.title || '');
  const [content, setContent] = useState(initial.content || '');
  const [tags, setTags] = useState((initial.tags || []).join(', '));
  const [published, setPublished] = useState(initial.published ?? true);
  const [image, setImage] = useState(initial.image || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = {
      title,
      content,
      tags: tags.split(',').map((t) => t.trim()).filter(Boolean),
      published,
      image: image || null
    };
    onSubmit(payload);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <label className="block">
        <span className="text-sm font-medium text-gray-700">Title</span>
        <input value={title} onChange={(e) => setTitle(e.target.value)} required maxLength={200} className="mt-1 w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900/10 focus:border-gray-500" />
      </label>
      <label className="block">
        <span className="text-sm font-medium text-gray-700">Content</span>
        <textarea value={content} onChange={(e) => setContent(e.target.value)} required rows={10} className="mt-1 w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900/10 focus:border-gray-500" />
      </label>
      <label className="block">
        <span className="text-sm font-medium text-gray-700">Tags (comma separated)</span>
        <input value={tags} onChange={(e) => setTags(e.target.value)} className="mt-1 w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900/10 focus:border-gray-500" />
      </label>
      <label className="block">
        <span className="text-sm font-medium text-gray-700">Featured Image URL (optional)</span>
        <input value={image} onChange={(e) => setImage(e.target.value)} className="mt-1 w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900/10 focus:border-gray-500" />
      </label>
      <label className="flex items-center gap-2 text-sm text-gray-700">
        <input type="checkbox" checked={published} onChange={(e) => setPublished(e.target.checked)} className="h-4 w-4" />
        Published
      </label>
      <button type="submit" disabled={submitting} className="px-4 py-2 rounded-md bg-gray-900 text-white hover:bg-gray-800 disabled:opacity-60">{submitting ? 'Saving…' : 'Save'}</button>
    </form>
  );
};

export default BlogForm;


