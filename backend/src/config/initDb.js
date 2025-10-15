import pool from "./db.js";

export async function initDb() {
  try {
    // 1. Enable the UUID extension if it's not already enabled
    await pool.query(`CREATE EXTENSION IF NOT EXISTS "uuid-ossp";`);
    console.log("✅ UUID extension is ready.");

    // 2. Create the 'users' table with a UUID primary key
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100) NOT NULL UNIQUE,
        password TEXT NOT NULL,
        role VARCHAR(50) NOT NULL CHECK (role IN ('customer', 'driver', 'admin')),
        is_verified BOOLEAN DEFAULT false,
        otp VARCHAR(6),
        otp_expires_at TIMESTAMP,
        password_reset_token TEXT,
        password_reset_expires_at TIMESTAMP,
        created_at TIMESTAMP DEFAULT NOW()
      );
    `);

    console.log("✅ User table is ready with UUIDs.");

    await pool.query(`
      CREATE TABLE IF NOT EXISTS drivers (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        user_id UUID NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
        mobile_number VARCHAR(20),
        profile_pic TEXT,
        license_number VARCHAR(50) NOT NULL,
        vehicle_number VARCHAR(50) NOT NULL,
        vehicle_model VARCHAR(100),
        vehicle_type VARCHAR(50),
        experience_years INT DEFAULT 0,
        verified BOOLEAN DEFAULT false,
        rating DECIMAL(3,2) DEFAULT 0.00,
        created_at TIMESTAMP DEFAULT NOW()
      );
    `);
    console.log("✅ Drivers table is ready.");

      //  DRIVER DOCUMENTS TABLE
      await pool.query(`
        CREATE TABLE IF NOT EXISTS driver_documents (
          id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
          driver_id UUID NOT NULL REFERENCES drivers(id) ON DELETE CASCADE,
          document_type VARCHAR(50) NOT NULL CHECK (document_type IN ('driving_license_front', 'driving_license_back', 'cnic_front', 'cnic_back', 'vehicle_registration_front', 'vehicle_registration_back', 'vehicle_front', 'vehicle_back', 'profile_pic')),
          document_url TEXT NOT NULL,
          uploaded_at TIMESTAMP DEFAULT NOW(),
          UNIQUE (driver_id, document_type)
        );
      `);
      console.log("✅ Driver documents table is ready.");

      
       // 5️⃣ CUSTOMERS TABLE
    await pool.query(`
      CREATE TABLE IF NOT EXISTS customers (
        id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
        user_id UUID NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
        address TEXT,
        mobile_number VARCHAR(20),
        profile_pic TEXT,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
      );
    `);
    console.log("✅ Customers table is ready.");

  

    // 3. Create the 'refresh_tokens' table with UUIDs
    await pool.query(`CREATE TABLE IF NOT EXISTS refresh_tokens (
            id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
            user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
            token TEXT NOT NULL UNIQUE,
            expires_at TIMESTAMP NOT NULL,
            created_at TIMESTAMP DEFAULT NOW()
        );`);
    console.log("✅ Refresh Tokens table is ready with UUIDs.");
  } catch (error) {
    console.error("❌ Failed to initialize database tables:", error);
    throw error;
  }
}
