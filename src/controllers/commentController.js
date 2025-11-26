import CommentModel from '../models/Comment.js';
export async function freezeComment(req, res, next) {
try {
const { id } = req.params;
const c = await CommentModel.findById(id);
if (!c) return res.status(404).json({ message: 'Not found' });
c.frozen = true;
await c.save();
res.json({ message: 'Comment frozen' });
} catch (err) { next(err); }
}


export async function hardDeleteComment(req, res, next) {
try {
const { id } = req.params;
const c = await CommentModel.findById(id);
if (!c) return res.status(404).json({ message: 'Not found' });
if (String(c.author) !== String(req.user._id) && req.user.role !== 'admin') return res.status(403).json({ message: 'Forbidden' });
await c.deleteOne();
res.json({ message: 'Deleted' });
} catch (err) { next(err); }
}


export async function updateComment(req, res, next) {
try {
const { id } = req.params;
const c = await CommentModel.findById(id);
if (!c || c.deleted) return res.status(404).json({ message: 'Not found' });
if (c.frozen) return res.status(403).json({ message: 'Frozen' });
if (String(c.author) !== String(req.user._id) && req.user.role !== 'admin') return res.status(403).json({ message: 'Forbidden' });
c.content = req.body.content ?? c.content;
await c.save();
res.json(c);
} catch (err) { next(err); }
}