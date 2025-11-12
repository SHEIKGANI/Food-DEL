import mongoose from "mongoose";

export const connectDB = async () => {
  await mongoose
    .connect(
      "mongodb+srv://shiekgani17:Ahamadu27@cluster0.1mg35x1.mongodb.net/food-del").then(
        () => console.log("MongoDB connected")
      )};