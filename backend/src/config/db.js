// mongoose.connect(process.env.MONGO_URL).then(()=>{
//     console.log("Database connected")
// }).catch(err=>{
//     console.log(err)
// })
import mongoose from "mongoose";

export const connectDB=async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URL)
        console.log("Database connected")
    }catch(error){
     console.error("Error connecting to MONGODB",error) 
     process.exit(1)
    }
}