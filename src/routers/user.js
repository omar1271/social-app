import express from 'express';
import { authenticate, requireAdmin } from '../middlewares/auth.js';
import User from '../models/User.js';
const router = express.Router();


// block user (admin)
router.post('/:id/block', authenticate, requireAdmin, async (req, res, next) => {
try {
const u = await User.findById(req.params.id);
if (!u) return res.status(404).json({ message: 'Not found' });
u.blocked = true;
await u.save();
res.json({ message: 'Blocked' });
} catch (err) { next(err); }
});


// unblock
router.post('/:id/unblock', authenticate, requireAdmin, async (req, res, next) => {
try {
const u = await User.findById(req.params.id);
if (!u) return res.status(404).json({ message: 'Not found' });
u.blocked = false;
await u.save();
res.json({ message: 'Unblocked' });
} catch (err) { next(err); }
});


// get user
router.get('/:id', authenticate, async (req, res, next) => {
try {
const u = await User.findById(req.params.id).select('-password');
if (!u) return res.status(404).json({ message: 'Not found' });
res.json(u);
} catch (err) { next(err); }
});


export default router;