import mongoose from "mongoose";

const connectDB = async ()=>{
     try{ 
          await mongoose.connect("mongodb://127.0.0.1:27017/basicCrud");
          console.log("Connected to database successfully")
     }catch(e){
          console.log("Error while connecting database")
     }
}

export default connectDB;
