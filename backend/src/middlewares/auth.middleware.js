import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { ApiError } from "../utils/ApiError.js";
dotenv.config({
  path: "././.env",
});

export const verifyToken = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      throw new ApiError(401, "Unauthorized");
    }

    const authToken = authHeader.split(" ")[1];
    if (!authToken) {
      throw new ApiError(401, "Unauthorized");
    }
    const decodedToken = jwt.verify(authToken, process.env.ACCESS_TOKEN_SECRET);
    req.user_id = decodedToken.id;
    next();
  } catch (error) {
    next(error);
  }
};
