import { ApiError } from "../../../utils/ApiError.js";
import { ApiResponse } from "../../../utils/ApiResponse.js";
import { DB_createDriverProfile } from "../../../model/driver.model.js";
import { DB_createDriverProfileDocument } from "../../../model/driver.model.js";
import { deleteFromCloudinary } from "../../../utils/cloudinary.helper.js";


export const createDriverProfile = async (req, res, next) => {
    try {
            const textData =req.body;
            const userId=req.user_id;
            const fileUploadLinks = req.files;

            if(!fileUploadLinks || Object.keys(fileUploadLinks).length < 9){
                throw new ApiError(400,"All files are required");
            }
            if(!fileUploadLinks.profile_pic){
                throw new ApiError(400,"Profile picture is required");
            }

            const profilePicUrl = fileUploadLinks.profile_pic[0].path;


            const newDriver = await DB_createDriverProfile(userId,textData,profilePicUrl);
            const driver_id = newDriver.id;

            for(const doc_type in fileUploadLinks){
                const docURL=fileUploadLinks[doc_type][0].path;
                await DB_createDriverProfileDocument(driver_id,doc_type,docURL);
            }

            res.status(201).json(new ApiResponse(201,newDriver,"Driver Profile Created Successfully"));
        } catch (error) {
            if (req.files) {
                console.log("An error occurred. Cleaning up uploaded files from Cloudinary...");
                const files = Object.values(req.files).flat(); // Get a flat array of all file objects
                for (const file of files) {
                    // The 'filename' property from multer-storage-cloudinary is the public_id
                    if (file.filename) {
                        await deleteFromCloudinary(file.filename);
                    }
                }
                await deleteFromCloudinary(req.files.profile_pic[0].path);
            }
            next(error);
        }
    }