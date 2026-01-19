import mongoose from "mongoose";

const connectDB = async () => {
    try {
        mongoose.connection.on('connected', () => {
            console.log("✅ Database Connected: hotel-booking");
        });

        mongoose.connection.on('error', (err) => {
            console.error("❌ MongoDB connection error:", err);
        });

        // We combine the base URI + Database Name + Parameters
        const connectionString = `${process.env.MONGODB_URI}/hotel-booking?retryWrites=true&w=majority`;
        
        await mongoose.connect(connectionString);
        
    } catch (error) {
        console.error("Critical Database Error:", error.message);
        process.exit(1); // Stop the server if DB connection fails
    }
};

export default connectDB;