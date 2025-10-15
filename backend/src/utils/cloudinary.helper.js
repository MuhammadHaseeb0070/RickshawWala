import { v2 as cloudinary } from 'cloudinary';

const deleteFromCloudinary = async (publicId) => {
    try {
        if (!publicId) return null;
     
        const result = await cloudinary.uploader.destroy(publicId, { resource_type:'image'});
        return result;
    } catch (error) {
        // Even if cleanup fails, we don't want to crash the app. Log it.
        console.error("Error deleting file from Cloudinary:", error);
        return null;
    }
};

export { deleteFromCloudinary };