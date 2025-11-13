import cloudinary from "../config/cloudinary.js";

const uploadToCloudinary = async (filePath) => {
    try {
        const result = await cloudinary.uploader.upload(filePath, {
            folder: 'cars_api_uploads',
        });
        return {
            success: true,
            url: result.secure_url,
            publicId: result.public_id, 
        };
    } catch (error) {
        return {
            success: false,
            message: error.message,
        };
    }
}

const deleteFromCloudinary = async (publicId) => {
    try {
        const result = await cloudinary.uploader.destroy(`cars_api_uploads/${publicId}`);
        return {
            success: true,
            result: result,
        };
    } catch (error) {
        return {
            success: false,
            message: error.message,
        };
    }       
};

export { uploadToCloudinary , deleteFromCloudinary };