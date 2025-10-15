import pool from "../config/db.js";
import { ApiError } from "../utils/ApiError.js";

export const DB_createDriverProfile = async (user_id, textData, profilePicUrl) => {
    const { mobile_number, license_number, vehicle_number, vehicle_model, vehicle_type, experience_year } = textData;

    if (
        !mobile_number?.trim() ||
        !license_number?.trim() ||
        !vehicle_number?.trim() ||
        !vehicle_model?.trim() ||
        !vehicle_type?.trim() ||
        !experience_year
    ) {
        throw new ApiError(400, "All driver profile fields are required");
    }

    // Check if a driver profile already exists for this user_id
    const checkResult = await pool.query(
        `SELECT id FROM drivers WHERE user_id = $1`,
        [user_id]
    );
    if (checkResult.rows.length > 0) {
        throw new ApiError(400, "Driver profile already exists for this user.");
    }

    const result = await pool.query(
        `INSERT INTO drivers (user_id, mobile_number, profile_pic, license_number, vehicle_number, vehicle_model, vehicle_type, experience_years) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING id, user_id`,
        [user_id, mobile_number, profilePicUrl, license_number, vehicle_number, vehicle_model, vehicle_type, experience_year]
    );
    return result.rows[0];
}


export const DB_createDriverProfileDocument = async (driver_id,doc_type,docURL) => {
        const result = await pool.query(`INSERT INTO driver_documents (driver_id,document_type,document_url) VALUES ($1,$2,$3) RETURNING id,driver_id`, [driver_id,doc_type,docURL]);
        return result.rows[0];
}
