import { DB_updateCustomerProfile } from "../../../model/customer.model.js";
import { ApiError } from "../../../utils/ApiError.js";


export const updateCustomerProfile = async (req, res, next) => {
  
    const fileUploadLink = req.file;
    const userId = req.user_id;
    let profilePicUrl = null;

    // Debug: Log the entire file object to see its structure
    console.log("=== DEBUG: File Upload Object ===");
    console.log("req.file:", JSON.stringify(fileUploadLink, null, 2));
    console.log("req.body:", JSON.stringify(req.body, null, 2));

    // When using multer-storage-cloudinary, the file object has 'path' property with the URL
    if( fileUploadLink && fileUploadLink.path){
        profilePicUrl = fileUploadLink.path;
        console.log("Profile pic URL extracted:", profilePicUrl);
    } else {
        console.log("No file uploaded or path not found");
    }

  
    if(!req.user_id){
        throw new ApiError(400,"User ID is required");
    }
    const customerData = {
        address: req.body.address || null,
        mobileNumber: req.body.mobileNumber || null,
        profilePicUrl: profilePicUrl || null,
        userId: req.user_id
    };

    // Debug: Log what we're sending to the database
    console.log("=== DEBUG: Data being sent to database ===");
    console.log("customerData:", JSON.stringify(customerData, null, 2));

    const customer = await DB_updateCustomerProfile(customerData.userId, customerData.address, customerData.profilePicUrl, customerData.mobileNumber);
    
    // Debug: Log the result from database
    console.log("=== DEBUG: Database update result ===");
    console.log("Updated customer:", JSON.stringify(customer, null, 2));
    res.status(200).json({
        success: true,
        message: "Customer profile updated successfully",
        customer
    });
}