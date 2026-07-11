import mongoose from "mongoose";
import  {DB_NAME} from "../constants.js"
import dotenv from "dotenv";
dotenv.config();



const connectToDb = async () => {
  try {
    const connection = await mongoose.connect(
      `${process.env.MONGOOSE_URL}/${DB_NAME}`,
    );
    console.log(`MONGODB IS CONNECTED`);
    console.log(connection.connection.host);
    console.log(connection.connection.name);
  } catch (error) {
    console.log(`FAILED TO CONNECT TO DATABASE : ${error}`)
    process.exit(1)
  }
};


export default connectToDb