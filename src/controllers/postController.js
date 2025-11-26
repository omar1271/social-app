import Post from '../models/Post.js';


export async function likePost(req, res, next) {
try {
const { id } = req.params;
const post = await Post.findById(id);
if (!post || post.deleted) return res.status(404).json({ message: 'Not found' });
if (post.likes.includes(req.user._id)) {
// unlike
post.likes = post.likes.filter(id => String(id) !== String(req.user._id));
} else {
post.likes.push(req.user._id);
}
await post.save();
res.json({ likesCount: post.likes.length, liked: post.likes.includes(req.user._id) });
} catch (err) { next(err); }
}


export async function freezePost(req, res, next) {
try {
const { id } = req.params;
const post = await Post.findById(id);
if (!post) return res.status(404).json({ message: 'Not found' });
post.frozen = true;
await post.save();
res.json({ message: 'Post frozen' });
} catch (err) { next(err); }
}


export async function hardDeletePost(req, res, next) {
try {
const { id } = req.params;
const post = await Post.findById(id);
if (!post) return res.status(404).json({ message: 'Not found' });
// Only admin or author can hard delete
if (String(post.author) !== String(req.user._id) && req.user.role !== 'admin') return res.status(403).json({ message: 'Forbidden' });
// physically remove post and its comments
await Comment.deleteMany({ post: post._id });
await post.deleteOne();
res.json({ message: 'Deleted' });
} catch (err) { next(err); }
}