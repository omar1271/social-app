import express from 'express';
import { authenticate } from '../middlewares/auth.js';
import {
createPost, updatePost, getPostById, likePost, freezePost, hardDeletePost
} from '../controllers/postController.js';
const router = express.Router();
router.post('/', authenticate, createPost);
router.get('/:id', getPostById);
router.put('/:id', authenticate, updatePost);
router.post('/:id/like', authenticate, likePost);
router.post('/:id/freeze', authenticate, freezePost);
router.delete('/:id/hard', authenticate, hardDeletePost);
export default router;