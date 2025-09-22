import Blog from '../models/Blog.js';

export const listBlogs = async (req, res) => {
  const page = parseInt(req.query.page || '1', 10);
  const limit = parseInt(req.query.limit || '10', 10);
  const skip = (page - 1) * limit;
  const query = {};
  if (req.query.q) {
    query.$text = { $search: req.query.q };
  }
  try {
    const [items, total] = await Promise.all([
      Blog.find(query)
        .populate('author', 'name avatar')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      Blog.countDocuments(query)
    ]);
    return res.json({ success: true, items, page, totalPages: Math.ceil(total / limit), total });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to fetch blogs' });
  }
};

export const getBlog = async (req, res) => {
  try {
    // Support both id and slug
    const identifier = req.params.id;
    const query = /^[0-9a-fA-F]{24}$/.test(identifier) ? { _id: identifier } : { slug: identifier };
    const blog = await Blog.findOne(query).populate('author', 'name avatar');
    if (!blog) return res.status(404).json({ success: false, message: 'Blog not found' });
    return res.json({ success: true, blog });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to fetch blog' });
  }
};

export const createBlog = async (req, res) => {
  const { title, content, tags, image, published = true } = req.body;
  if (!title || !content) {
    return res.status(400).json({ success: false, message: 'Title and content are required' });
  }
  if (content.length < 10) {
    return res.status(400).json({ success: false, message: 'Content must be at least 10 characters' });
  }
  try {
    const blog = await Blog.create({ title, content, tags, image, published, author: req.user.id });
    return res.status(201).json({ success: true, blog });
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ success: false, message: Object.values(err.errors).map((e) => e.message).join(', ') });
    }
    // eslint-disable-next-line no-console
    console.error('Create blog error:', err);
    return res.status(500).json({ success: false, message: 'Failed to create blog' });
  }
};

export const updateBlog = async (req, res) => {
  const { title, content, tags, image, published } = req.body;
  try {
    const identifier = req.params.id;
    const query = /^[0-9a-fA-F]{24}$/.test(identifier) ? { _id: identifier } : { slug: identifier };
    const blog = await Blog.findOne(query);
    if (!blog) return res.status(404).json({ success: false, message: 'Blog not found' });
    if (blog.author.toString() !== req.user.id) return res.status(403).json({ success: false, message: 'Not authorized' });
    blog.title = title ?? blog.title;
    blog.content = content ?? blog.content;
    blog.tags = tags ?? blog.tags;
    blog.image = image ?? blog.image;
    if (typeof published === 'boolean') blog.published = published;
    try {
      await blog.save();
    } catch (err) {
      if (err.name === 'ValidationError') {
        return res.status(400).json({ success: false, message: Object.values(err.errors).map((e) => e.message).join(', ') });
      }
      // eslint-disable-next-line no-console
      console.error('Update blog error:', err);
      return res.status(500).json({ success: false, message: 'Failed to update blog' });
    }
    return res.json({ success: true, blog });
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('Update blog error:', err);
    return res.status(500).json({ success: false, message: 'Failed to update blog' });
  }
};

export const deleteBlog = async (req, res) => {
  try {
    const identifier = req.params.id;
    const query = /^[0-9a-fA-F]{24}$/.test(identifier) ? { _id: identifier } : { slug: identifier };
    const blog = await Blog.findOne(query);
    if (!blog) return res.status(404).json({ success: false, message: 'Blog not found' });
    if (blog.author.toString() !== req.user.id) return res.status(403).json({ success: false, message: 'Not authorized' });
    await blog.deleteOne();
    return res.json({ success: true });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to delete blog' });
  }
};

export const listUserBlogs = async (req, res) => {
  try {
    const items = await Blog.find({ author: req.params.userId }).sort({ createdAt: -1 });
    return res.json({ success: true, items });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to fetch user blogs' });
  }
};


