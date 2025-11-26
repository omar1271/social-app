import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';


const Schema = mongoose.Schema;


const UserSchema = new Schema({
name: { type: String, required: true },
email: { type: String, required: true, unique: true, lowercase: true },
password: { type: String, required: true },
blocked: { type: Boolean, default: false },
blockedBy: [{ type: Schema.Types.ObjectId, ref: 'User' }],
friends: [{ type: Schema.Types.ObjectId, ref: 'User' }],
role: { type: String, enum: ['user','admin'], default: 'user' },
createdAt: { type: Date, default: Date.now }
});


UserSchema.pre('save', async function(next) {
if (!this.isModified('password')) return next();
const salt = await bcrypt.genSalt(10);
this.password = await bcrypt.hash(this.password, salt);
next();
});


UserSchema.methods.comparePassword = async function(candidate) {
return bcrypt.compare(candidate, this.password);
};


export default mongoose.model('Post', PostSchema);