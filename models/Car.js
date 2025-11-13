import mongoose from "mongoose";

const carSchema = new mongoose.Schema({
    make: { 
        type: String, 
        required: [ true, 'Make is required'] 
    },
    model: { 
        type: String, 
        required: [ true, 'Model is required']  
    },
    year: { 
        type: Number,
        required: [ true, 'Year is required'],
        min: [1886, 'Year must be 1886 or later'] 
    },
    color: { 
        type: String 
    },
    price: {
        type: Number,
        required: [ true, 'Price is required'],
        min: [0, 'Price must be a positive number'] 
    }
}, {
    timestamps: true
});

export const Car = mongoose.model('Car', carSchema);
export default Car;