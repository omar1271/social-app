import Post from '../models/Post.js';


export async function toggleLikeOnPost(postId, userId) {
const post = await Post.findById(postId);
if (!post || post.deleted) throw new Error('Post not found');
const exists = post.likes.find(l => String(l) === String(userId));
if (exists) {
post.likes = post.likes.filter(l => String(l) !== String(userId));
} else {
post.likes.push(userId);
}
await post.save();
return { likesCount: post.likes.length, liked: !exists };
}