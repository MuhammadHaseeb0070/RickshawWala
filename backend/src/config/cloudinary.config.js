import {v2 as cloudinary} from "cloudinary";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import dotenv from "dotenv";
dotenv.config({
    path: "./.env"
})
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
})

const profileStorage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: "rickshaw-wala/profile-pics",
        allowed_formats: ["jpg","jpeg","png"],
        // --- TRANSFORMATION ADDED HERE ---
        transformation: [{ 
            width: 500, 
            height: 500, 
            crop: 'fill', 
            gravity: 'face', 
            quality: 'auto', 
            fetch_format: 'auto' 
        }]
    }
});
const driverDocumentStorage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: "rickshaw-wala/driver-documents",
        allowed_formats: ["jpg","jpeg","png","pdf"],
        transformation: [{ 
            quality: 'auto', 
            fetch_format: 'auto' 
        }]
    }
})


export {profileStorage,driverDocumentStorage};