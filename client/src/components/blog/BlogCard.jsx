import { Link } from 'react-router-dom';

const BlogCard = ({ blog }) => (
  <article className="border border-gray-200 rounded-2xl overflow-hidden bg-white hover:shadow-md transition-shadow">
    {blog.image && (
      <Link to={`/blogs/${blog.slug || blog._id}`}>
        <img src={blog.image} alt="" className="w-full h-40 object-cover" />
      </Link>
    )}
    <div className="p-4">
      <h3 className="text-base font-semibold text-gray-900 mb-1 line-clamp-2">
        <Link to={`/blogs/${blog.slug || blog._id}`} className="hover:underline">{blog.title}</Link>
      </h3>
      <p className="text-xs text-gray-500 mb-2">By {blog.author?.name || 'Unknown'} • {new Date(blog.createdAt).toLocaleDateString()}</p>
      <p className="text-gray-700 text-sm line-clamp-3">{blog.content}</p>
    </div>
  </article>
);

export default BlogCard;


