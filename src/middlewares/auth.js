import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import User from '../models/User.js';
dotenv.config();


export async function authenticate(req, res, next) {
try {
const token = req.headers.authorization?.split(' ')[1];
if (!token) return res.status(401).json({ message: 'Unauthorized' });
const payload = jwt.verify(token, process.env.JWT_SECRET);
const user = await User.findById(payload.id);
if (!user) return res.status(401).json({ message: 'Invalid token' });
if (user.blocked) return res.status(403).json({ message: 'User blocked' });
req.user = user;
next();
} catch (err) {
return res.status(401).json({ message: 'Unauthorized', error: err.message });
}
}


export function requireAdmin(req, res, next) {
if (!req.user || req.user.role !== 'admin') return res.status(403).json({ message: 'Admin only' });
next();
}


// --------------------------- src/middlewares/errorHandler.js ---------------------------
export function errorHandler(err, req, res, next) {
console.error(err);
res.status(err.status || 500).json({ message: err.message || 'Server error' });
}


// --------------------------- src/controllers/authController.js ---------------------------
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