import express from 'express';
import authMiddleware from '../middlewares/auth-middleware.js';
import adminMiddleware  from '../middlewares/admin-middleware.js';
import uploadMiddleware from '../middlewares/upload-middleware.js';
import { fetchImages, UploadImage , deleteImage } from '../controllers/imageController.js';

const router = express.Router();

//upload image
router.post('/upload-image',authMiddleware,adminMiddleware,uploadMiddleware.single('image') , UploadImage);

//get all images
router.get('/all-images', authMiddleware, fetchImages);

//get image by id
router.get('/:id', async (req, res) => {
    res.send('Get image by ID route');
});

//delete image by id
router.delete('/:id', authMiddleware, adminMiddleware, deleteImage);

export default router;

