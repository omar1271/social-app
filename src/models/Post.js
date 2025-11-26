import mongoose from 'mongoose';
const Schema = mongoose.Schema;


const PostSchema = new Schema({
author: { type: Schema.Types.ObjectId, ref: 'User', required: true },
content: { type: String, default: '' },
tags: [String],
likes: [{ type: Schema.Types.ObjectId, ref: 'User' }],
frozen: { type: Boolean, default: false },
deleted: { type: Boolean, default: false },
createdAt: { type: Date, default: Date.now },
updatedAt: { type: Date }
});


export default mongoose.model('Post', PostSchema);