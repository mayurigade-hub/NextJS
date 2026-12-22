import mongoose from "mongoose";

export async function connectToDatabase() {
  try {
    await mongoose.connect(process.env.MONGO_URL as string);
    const connection = mongoose.connection;

    connection.on("connected", () => {
      console.log("Connected to MongoDB successfully");
    });

    connection.on("error", (err) => {
    console.error("MongoDB connection error:", err);
    });
    
    } 
    catch (error) {
    console.error("Error connecting to MongoDB:", error);
    throw error;
  }
}