import User from '../models/User.js';


export async function blockUser(req, res, next) {
try {
const u = await User.findById(req.params.id);
if (!u) return res.status(404).json({ message: 'Not found' });
u.blocked = true;
await u.save();
res.json({ message: 'Blocked' });
} catch (err) { next(err); }
}


export async function unblockUser(req, res, next) {
try {
const u = await User.findById(req.params.id);
if (!u) return res.status(404).json({ message: 'Not found' });
u.blocked = false;
await u.save();
res.json({ message: 'Unblocked' });
} catch (err) { next(err); }
}


export async function getUser(req, res, next) {
try {
const u = await User.findById(req.params.id).select('-password');
if (!u) return res.status(404).json({ message: 'Not found' });
res.json(u);
} catch (err) { next(err); }
}