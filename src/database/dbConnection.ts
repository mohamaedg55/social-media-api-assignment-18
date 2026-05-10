import mongoose from "mongoose";

// NEW: Database connection function
const dbConnection = async (): Promise<void> => {
  try {
    await mongoose.connect(process.env.MONGO_URI as string);

    console.log("MongoDB Connected Successfully");
  } catch (error) {
    console.log("Database Connection Error");

    console.log(error);
  }
};

export default dbConnection;
