import User from '../models/User.js';

export const getPublicProfile = async (req, res) => {
  try {
    const user = await User.findById(req.params.userId).select('name avatar bio createdAt');
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    return res.json({ success: true, user });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to fetch user' });
  }
};


