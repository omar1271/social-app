import express from 'express';
import { authenticate } from '../middlewares/auth.js';
import {
addComment, getCommentById, getCommentsWithReplies, freezeComment, hardDeleteComment, updateComment
} from '../controllers/commentController.js';
const router = express.Router();
router.post('/:postId', authenticate, addComment);
router.get('/byid/:id', getCommentById);
router.get('/post/:postId', getCommentsWithReplies);
router.post('/:id/freeze', authenticate, freezeComment);
router.delete('/:id/hard', authenticate, hardDeleteComment);
router.put('/:id', authenticate, updateComment);
export default router;