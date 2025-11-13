import express from 'express';
import dotenv from 'dotenv';
import { connectDB } from './database/db.js';
import carRoutes from './routes/car-routes.js';
import authRoutes from './routes/auth-routes.js';
import homeRoutes from './routes/home-routes.js';
import adminRoutes from './routes/admin-routes.js';
import imageRoutes from './routes/image-routes.js';

dotenv.config();

//connect db
connectDB();

const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//define routes
app.use('/api', carRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/home', homeRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/images', imageRoutes); 

//start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
}); 