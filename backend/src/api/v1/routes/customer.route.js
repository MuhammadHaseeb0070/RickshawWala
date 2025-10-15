import express from "express";
import { verifyToken } from "../../../middlewares/auth.middleware.js";
import { asyncHandler } from "../../../utils/asyncHandler.js";
import { updateCustomerProfile } from "../controllers/customer.controller.js";
import { uploadUserProfile } from "../../../middlewares/multer.middleware.js";

const router = express.Router();

router.post("/updateCustomerProfile", verifyToken,uploadUserProfile, asyncHandler(updateCustomerProfile));

export default router;