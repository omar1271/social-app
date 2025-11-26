import User from '../models/User.js';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();


function signToken(user) {
return jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });
}


export async function register(req, res, next) {
try {
const { name, email, password } = req.body;
if (!name || !email || !password) return res.status(400).json({ message: 'Missing fields' });
const exists = await User.findOne({ email });
if (exists) return res.status(400).json({ message: 'Email already used' });
const user = await User.create({ name, email, password });
return res.json({ user: { id: user._id, name: user.name, email: user.email }, token: signToken(user) });
} catch (err) { next(err); }
}


export async function login(req, res, next) {
try {
const { email, password } = req.body;
const user = await User.findOne({ email });
if (!user) return res.status(400).json({ message: 'Invalid credentials' });
const ok = await user.comparePassword(password);
if (!ok) return res.status(400).json({ message: 'Invalid credentials' });
return res.json({ user: { id: user._id, name: user.name, email: user.email }, token: signToken(user) });
} catch (err) { next(err); }
}