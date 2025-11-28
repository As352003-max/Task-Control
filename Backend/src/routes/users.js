import express from 'express';
const router = express.Router();
import { registerUser, loginUser } from '../controllers/userController.js'; // Note .js extension
import { protect } from '../middleware/authMiddleware.js'; // Note .js extension

router.post('/signup', registerUser);
router.post('/login', loginUser);

router.get('/profile', protect, (req, res) => {
  res.json({ user: req.user, message: 'This is a protected profile.' });
});

export default router; // Export default