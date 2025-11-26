import express from 'express';
import auth from './auth.js';
import posts from './posts.js';
import comments from './comments.js';
import users from './users.js';
import friends from './friends.js';


const router = express.Router();
router.use('/auth', auth);
router.use('/posts', posts);
router.use('/comments', comments);
router.use('/users', users);
router.use('/friends', friends);


router.get('/', (req, res) => res.json({ ok: true }));
export default router;