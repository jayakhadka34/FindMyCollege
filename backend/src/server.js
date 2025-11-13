
import dotenv from 'dotenv'
dotenv.config()
import express from 'express'
import helmet from 'helmet'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import mongoose from 'mongoose'
import { connectDB } from './config/db.js'
import authRouter from "./routers/authRouter.js"
import postRouter from "./routers/postsRouter.js"
import collegeRouter from "./routers/collegeRouter.js"
import courseRouter from "./routers/courseRouter.js"
import cartRouter from "./routers/cartRoutes.js"
import chatRouter from "./routers/chatRouter.js";

console.log('Email:', process.env.NODE_CODE_SENDING_EMAIL_ADDRESS);
console.log('Password:', process.env.NODE_CODE_SENDING_PASSWORD ? 'Loaded' : 'Missing');


const app= express()
app.use(cors())
const PORT =process.env.PORT || 5001
app.use(cors())
app.use(helmet())
app.use(cookieParser())
app.use(express.json())
app.use(express.urlencoded({extended:true}))


app.use('/api/auth', authRouter)
app.use('/api/posts', postRouter)
app.use("/api/colleges", collegeRouter);
app.use("/api/courses", courseRouter);
app.use("/api/cart", cartRouter);
app.use("/api/chat", chatRouter);
app.get("/",(req,res)=>{
    res.json({message:`Hello form the PORT:${PORT}`})
})

connectDB().then(()=>{
app.listen(PORT,()=>{
    console.log("server started on PORT:5001")
})
})
