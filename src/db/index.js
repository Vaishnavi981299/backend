import mongoose from "mongoose";
import {DB_NAME} from "../constants.js"

const connectDB = async () => { //DB is in another continent
    try{
        const connectionInstance =await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`);
        console.log(`MongoDB connected! DB HOST: ${connectionInstance.connection.host}`);
    }catch(error){
        console.error("ERROR: ", error);
        process.exit(1); 
    }
}
export default connectDB;








/*
import express from "express";
const app = express();
;( async () => {
    try{
        await mongoose.connect(`{process.env.MONGODB_URI}/${DB_NAME}`)
        app.on("error", () => {
            console.log("ERROR: ", error);
            throw error;
        })
        app.listen(process.env.PORT, () => {
            console.log(`Server is running on port ${process.env.PORT}`);
        })
    }catch(error){
        console.error("ERROR: ", error);
    }
})()
*/
