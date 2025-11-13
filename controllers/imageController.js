import Image from "../models/Image.js";
import { uploadToCloudinary , deleteFromCloudinary } from "../cloudinaryHelper/cloudinaryHelper.js";
import fs from 'fs';

const UploadImage = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ success: false, message: "No file uploaded" });
        }
        const filePath = req.file.path;

        const uploadResult = await uploadToCloudinary(filePath);

        if (!uploadResult.success) {
            return res.status(500).json({ success: false, message: "Cloudinary upload failed", error: uploadResult.message });
        }
        const newImage = new Image({
            url: uploadResult.url,
            publicId: uploadResult.publicId,
            uploadedBy: req.user.userId 
        });
        await newImage.save();
        // delete the file from local storage after upload
        // fs.unlinkSync(filePath);
        return res.status(201).json({ success: true, message: "Image uploaded successfully", data: newImage });

    } catch (error) {
        console.error("Error uploading image:", error);
        return res.status(500).json({ sucess:false, message: "Server Error", error: error.message });
    }
};

const fetchImages = async (req, res) => {
    try {
        const [limit, page] = [parseInt(req.query.limit) || 2, parseInt(req.query.page) || 1];
        const skip = (page - 1) * limit;
        const sortBy = req.query.sortBy || 'createdAt';
        const sortOrder = req.query.sortOrder === 'asc' ? 1 : -1;
        const totalImages = await Image.countDocuments({});
        const totalPages = Math.ceil(totalImages / limit);
        const sortObj = {};
        sortObj[sortBy] = sortOrder;
        
        const images = await Image.find({}).sort(sortObj).skip(skip).limit(limit).populate('uploadedBy', 'username email');
        return res.status(200).json({ success: true, currentPage:page, totalPages ,totalImages, data: images });
    } catch (error) {
        console.error("Error fetching images:", error);
        return res.status(500).json({ success: false, message: "Server Error", error: error.message });
    }   
};

const deleteImage = async (req, res) => {
    try {
        const { id } = req.params;  
        const image = await Image.findOne({ publicId: `cars_api_uploads/${id}` });
        const userId = req.user.userId;
        if (!image) {
            return res.status(404).json({ success: false, message: "Image not found" });
        }
        if (image.uploadedBy.toString() !== userId) {
            return res.status(403).json({ success: false, message: "You are not authorized to delete this image" });
        }
        // Optionally, you can also delete the image from Cloudinary here using its publicId
        const deleteResult = await deleteFromCloudinary(image.publicId);
        if (!deleteResult.success) {
            console.warn("Warning: Failed to delete image from Cloudinary:", deleteResult.message);
        }
        await Image.findOneAndDelete({publicId : id});
        return res.status(200).json({ success: true, message: "Image deleted successfully" });
    } catch (error) {
        console.error("Error deleting image:", error);
        return res.status(500).json({ success: false, message: "Server Error", error: error.message });
    }   
};



export { UploadImage , fetchImages , deleteImage };