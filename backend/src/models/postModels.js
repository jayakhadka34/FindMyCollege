import mongoose, { Schema } from "mongoose";

const postSchema= new mongoose.Schema({
title:{
    type:String,
    required:[true,"titile is required"],
    trim:true,
},
description:{
    type:String,
    required:[true,'description is required'],
    trim:true,
},
userId:{
type:mongoose.Schema.Types.ObjectId,
ref:'userModel',
required:true,

}
},{
    timestamps:true
})

const postModel=mongoose.model("postmodel", postSchema)
export  default postModel