import dotenv from "dotenv"
import mongoose from "mongoose";
dotenv.config();
const mongodbConnection = async () => {
  try {
    await mongoose.connect(`${process.env.MONGO_URI}`);
    console.log("MongoDb Connected Successfully!!!");
  } catch (error) {
    console.log("Error", error);
  }
};

export default mongodbConnection;
