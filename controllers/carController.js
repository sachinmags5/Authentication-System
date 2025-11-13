import Car from "../models/Car.js";

const getallCars = async (req, res) => {
    try{
        const cars = await Car.find();
        res.status(200).json(cars);
    }catch (error) {
        console.error('Error retrieving cars:', error);
        res.status(500).send('Server Error');
    }
}

const createCar = (req, res) => {
   try {
    const { make, model, year, color, price } = req.body;
    const newCar = new Car({
        make,
        model,
        year,
        color,
        price
    });
    newCar.save()
    .then((car) => {
        res.status(201).json(car);
    })
    .catch((error) => {
        console.error('Error saving car:', error);
        res.status(400).send('Bad Request');
    });
   } catch (error) {
    console.error('Error creating car:', error);
    res.status(500).send('Server Error');
   }
}

const getCarById = (req, res) => {
   try {
    const carId = req.params.id;
    Car.findById(carId)
    .then((car) => {
        if (!car) {
            return res.status(404).send('Car not found');
        }   
        res.status(200).json(car);
    }
    ).catch((error) => {
        console.error('Error retrieving car:', error);
        res.status(400).send('Bad Request');
    });
    } catch (error) {
        console.error('Error retrieving car:', error);
        res.status(500).send('Server Error');
   }
}

const updateCarById = (req, res) => {
   try {
    const carId = req.params.id;
    const updateData = req.body;
    
    Car.findByIdAndUpdate(carId, updateData, { new: true, runValidators: true })
    .then((car) => {
        if (!car) {
            return res.status(404).send('Car not found');
        }   
        res.status(200).json(car);
    })
    .catch((error) => {
        console.error('Error updating car:', error);
        res.status(400).send('Bad Request');
    });
    } catch (error) {
        console.error('Error updating car:', error);
        res.status(500).send('Server Error');
   }

}

const deleteCarById = (req, res) => {
    try {
        const carId = req.params.id;
        Car.findByIdAndDelete(carId)
        .then((car) => {
            if (!car) {
                return res.status(404).send('Car not found');
            }   
            res.status(200).send('Car deleted successfully');
        })
        .catch((error) => {
            console.error('Error deleting car:', error);
            res.status(400).send('Bad Request');
        });
    } catch (error) {
        console.error('Error deleting car:', error);
        res.status(500).send('Server Error');
    }
}       

export {
    getallCars,
    createCar,
    getCarById,
    updateCarById,
    deleteCarById
};

