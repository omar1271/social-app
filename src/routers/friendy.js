import express from 'express';
import { authenticate } from '../middlewares/auth.js';
import { sendFriendRequest, deleteFriendRequest, unfriend } from '../controllers/friendController.js';
const router = express.Router();
router.post('/request', authenticate, sendFriendRequest);
router.delete('/request/:id', authenticate, deleteFriendRequest);
router.delete('/unfriend/:userId', authenticate, unfriend);
export default router;