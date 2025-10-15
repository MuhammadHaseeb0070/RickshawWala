import express from "express";
import { verifyToken } from "../../../middlewares/auth.middleware.js";
import { asyncHandler } from "../../../utils/asyncHandler.js";
import { uploadDriverDocument } from "../../../middlewares/multer.middleware.js";
import { createDriverProfile } from "../controllers/driver.controller.js";

const router = express.Router();

router.post("/create-driver-profile",verifyToken,uploadDriverDocument,asyncHandler(createDriverProfile));

export default router;
