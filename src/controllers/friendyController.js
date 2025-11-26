import FriendRequest from '../models/FriendRequest.js';
import User from '../models/User.js';


export async function sendFriendRequest(req, res, next) {
try {
const { toId } = req.body;
if (String(toId) === String(req.user._id)) return res.status(400).json({ message: 'Cannot friend yourself' });
const existing = await FriendRequest.findOne({ from: req.user._id, to: toId, status: 'pending' });
if (existing) return res.status(400).json({ message: 'Request already sent' });
const fr = await FriendRequest.create({ from: req.user._id, to: toId });
res.json(fr);
} catch (err) { next(err); }
}


export async function deleteFriendRequest(req, res, next) {
try {
const { id } = req.params; // friend request id
const fr = await FriendRequest.findById(id);
if (!fr) return res.status(404).json({ message: 'Not found' });
if (String(fr.from) !== String(req.user._id) && String(fr.to) !== String(req.user._id) && req.user.role !== 'admin') return res.status(403).json({ message: 'Forbidden' });
await fr.deleteOne();
res.json({ message: 'Deleted' });
} catch (err) { next(err); }
}


export async function unfriend(req, res, next) {
try {
const { userId } = req.params;
await User.updateOne({ _id: req.user._id }, { $pull: { friends: userId } });
await User.updateOne({ _id: userId }, { $pull: { friends: req.user._id } });
res.json({ message: 'Unfriended' });
} catch (err) { next(err); }
}