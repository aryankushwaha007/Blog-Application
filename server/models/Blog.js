import mongoose from 'mongoose';

const blogSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 200 },
    content: { type: String, required: true, minlength: 10 },
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    image: { type: String, default: null },
    tags: [{ type: String, trim: true }],
    published: { type: Boolean, default: true },
    views: { type: Number, default: 0 },
    slug: { type: String, unique: true, index: true }
  },
  { timestamps: true }
);

// Text index for searchable fields (exclude tags to avoid array text index issue)
blogSchema.index({ title: 'text', content: 'text' });

// Create a URL-friendly slug from the title plus a short id suffix
function slugifyTitle(title) {
  return title
    .toString()
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');
}

blogSchema.pre('save', function setSlug(next) {
  if (!this.isModified('title') && this.slug) return next();
  const base = slugifyTitle(this.title || 'post');
  const suffix = this._id ? this._id.toString().slice(-6) : Math.random().toString(36).slice(2, 8);
  this.slug = `${base}-${suffix}`;
  next();
});

const Blog = mongoose.model('Blog', blogSchema);
export default Blog;


