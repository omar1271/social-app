import mongoose from 'mongoose';
const Schema = mongoose.Schema;


const CommentSchema = new Schema({
post: { type: Schema.Types.ObjectId, ref: 'Post', required: true },
author: { type: Schema.Types.ObjectId, ref: 'User', required: true },
content: { type: String, required: true },
parent: { type: Schema.Types.ObjectId, ref: 'Comment', default: null },
likes: [{ type: Schema.Types.ObjectId, ref: 'User' }],
frozen: { type: Boolean, default: false },
deleted: { type: Boolean, default: false },
createdAt: { type: Date, default: Date.now }
});


export default mongoose.model('Comment', CommentSchema);