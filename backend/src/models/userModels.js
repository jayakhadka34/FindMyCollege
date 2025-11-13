import mongoose from "mongoose";

const userSchema= new mongoose.Schema({
    email:{
        type: String,
        required:[true,'Email is required'],
        trim:true,
        unique:[true,'Email must be unique'],
        minLength:[5,"Email must have 5 characters!"],
        lowercase:true
    },
    password:{
        type:String,
        required:[true,"Password must be provided"],
        trim:true,
        select:false,
    },
    verified:{
        type:Boolean,
        default:false,
    },
    role:{
        type:String,
        enum:["user", "admin"],
        default:"user",
    },
     verificationCode: {
        type: String,
        select: false,
    },
    verificationCodeValidation:{
        type:Number,
        select:false,
    },
    forgotPasswordCode:{
        type:String,
        select:false
    },
    forgotPasswordCodeValidation:{
        type:Number,
        select:false,
    }
},{
    timestamps:true
})

const userModel=mongoose.model("userModel",userSchema)
export default userModel