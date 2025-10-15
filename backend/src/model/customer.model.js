import pool from "../config/db.js";

export const DB_createCustomer = async (userId) => {
    const customer = await pool.query(`INSERT INTO customers (user_id) VALUES ($1) RETURNING id,user_id`, [userId]);
    return customer.rows[0];
}
export const DB_updateCustomerProfile = async (user_id,address,profilePicUrl,mobileNumber) => {
    console.log("=== DEBUG: Database Query Parameters ===");
    console.log("user_id:", user_id);
    console.log("address:", address);
    console.log("profilePicUrl:", profilePicUrl);
    console.log("mobileNumber:", mobileNumber);
    
    const customer = await pool.query(`UPDATE customers SET address = $1, profile_pic = $2, mobile_number = $3 WHERE user_id = $4 RETURNING id, user_id, address, profile_pic, mobile_number`, [address,profilePicUrl,mobileNumber,user_id]);
    
    console.log("=== DEBUG: Database Query Result ===");
    console.log("Query result:", customer.rows[0]);
    
    return customer.rows[0];
}