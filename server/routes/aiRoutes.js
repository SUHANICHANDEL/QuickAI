import express from 'express';
import { auth } from '../middlewares/auth.js';
import { generateArticle, generateBlogTitle, generateImage, removeImageBackground, removeImageObject, resumeReview } from '../controllers/aiController.js';
import { requireAuth } from '@clerk/express';
import { upload } from '../configs/multer.js';

const aiRouter = express.Router();

aiRouter.post('/generate-article',auth, generateArticle)
aiRouter.post('/generate-blog-title', requireAuth(),auth, generateBlogTitle)
aiRouter.post('/generate-image', requireAuth(),auth, generateImage)
aiRouter.post('/remove-image-background',upload.single('image'), requireAuth(),auth, removeImageBackground)
aiRouter.post('/remove-image-object',upload.single('image'), requireAuth(),auth, removeImageObject)
aiRouter.post('/resume-review',upload.single('resume'), requireAuth(),auth, resumeReview)

export default aiRouter