import multer from "multer";
import { profileStorage, driverDocumentStorage } from "../config/cloudinary.config.js";

const uploadUserProfile = multer({ storage: profileStorage }).single("profile_pic");
const uploadDriverDocument = multer({ storage: driverDocumentStorage }).fields([
    { name: "driving_license_front", maxCount: 1 },
    { name: "driving_license_back", maxCount: 1 },
    { name: "cnic_front", maxCount: 1 },
    { name: "cnic_back", maxCount: 1 },
    { name: "vehicle_registration_front", maxCount: 1 },
    { name: "vehicle_registration_back", maxCount: 1 },
    { name: "vehicle_front", maxCount: 1 },
    { name: "vehicle_back", maxCount: 1 },
    { name: "profile_pic", maxCount: 1 }
]);

export { uploadUserProfile, uploadDriverDocument };