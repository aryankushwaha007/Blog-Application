import dotenv from 'dotenv';
import mongoose from 'mongoose';
import connectDatabase from '../config/database.js';
import User from '../models/User.js';
import Blog from '../models/Blog.js';

dotenv.config();

const run = async () => {
  try {
    await connectDatabase();

    const email = 'demo@blogapp.dev';
    const password = 'Password123!';
    const name = 'Demo User';

    let user = await User.findOne({ email });
    if (!user) {
      user = await User.create({ name, email, password, bio: 'I write demo blogs for this app.' });
    }

    const existing = await Blog.find({ author: user._id }).countDocuments();
    if (existing === 0) {
      await Blog.insertMany([
        {
          title: 'Welcome to BlogApp',
          content: 'This is a sample blog post to get you started. Edit or delete it, or create your own!\n\nBlogApp helps you write and share your ideas with the world.',
          author: user._id,
          tags: ['welcome', 'getting-started'],
          published: true
        },
        {
          title: 'Designing with Tailwind CSS',
          content: 'Tailwind CSS empowers rapid UI development with utility-first classes.\n\nUse responsive, hover, focus variants to build beautiful interfaces quickly.',
          author: user._id,
          tags: ['tailwind', 'design'],
          published: true
        },
        {
          title: 'MERN Stack Basics',
          content: 'MERN = MongoDB, Express, React, Node. This stack enables full-stack JavaScript development with a smooth developer experience.',
          author: user._id,
          tags: ['mern', 'fullstack'],
          published: true
        }
      ]);
    }

    // eslint-disable-next-line no-console
    console.log('Seed complete. Demo user:', email, 'Password:', password);
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error('Seed failed:', err);
  } finally {
    await mongoose.connection.close();
    process.exit(0);
  }
};

run();


