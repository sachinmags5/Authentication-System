import express from 'express';
import dotenv from 'dotenv';
import { getallCars, getCarById ,createCar, updateCarById ,deleteCarById} from '../controllers/carController.js'

//create router
const router = express.Router();
dotenv.config();

//define routes
router.get('/cars',getallCars);
router.get('/cars/:id', getCarById);
router.post('/cars', createCar );
router.put('/cars/:id', updateCarById);
router.delete('/cars/:id', deleteCarById); 

export default router;