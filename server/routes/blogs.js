import { Router } from 'express';
import { authenticate } from '../middleware/auth.js';
import { listBlogs, getBlog, createBlog, updateBlog, deleteBlog, listUserBlogs } from '../controllers/blogController.js';

const router = Router();

router.get('/', listBlogs);
router.get('/user/:userId', listUserBlogs);
router.get('/:id', getBlog);

router.post('/', authenticate, createBlog);
router.put('/:id', authenticate, updateBlog);
router.delete('/:id', authenticate, deleteBlog);

export default router;


