import { json } from 'express';
import {acceptCodeSchema, acceptFpCodeSchema, signinSchema, signupSchema} from '../middleware/validator.js'
import userModel from "../models/userModels.js"
import {doHash, doHashValidation, hmacProcess } from '../utlis/hashing.js'
import jwt from 'jsonwebtoken'
import transport from '../middleware/SendMail.js'
export async function signup (req,res){
    const {email, password}= req.body;
    try {
        const {error, value}= signupSchema.validate({email,password})
        if(error){
            return res.status(401).json({success:false, message:error.details[0].message})
        }
        const existingUser= await userModel.findOne({email})
        if(existingUser){
            return res.status(401).json({success:false, message:"User already exists!"})
        }
        const hashedPassword=await doHash(password,12)

        const newUser=new userModel({
        email,
        password:hashedPassword  
        })
        const result=await newUser.save();
        result.password=undefined;
        res.status(201).json({
            success:true, message:"Your account has been created successfully",
            result,
        })
    } catch (error) {
        console.log(error)
          res.status(500).json({ success: false, message: "Internal server error" });
    }
}
export async function signin (req,res){
   const {email,password}=req.body
   
   try {
    const {error,value}=signinSchema.validate({email,password})
    if (error){
        return res.status(401),json({success:false,message:error.details[0].message})
    }
    
    const existingUser= await userModel.findOne({email}).select('+password')
    if(!existingUser){
        return res.status(401).json({success:false,message:"User doesnot exist"})
    }
    const result=await doHashValidation(password,existingUser.password)
    if(!result){
        return res.status(401).json({success:false,message:"Invalid credentialls!"})
    }
    //creating the token
    const token=jwt.sign({
        userId: existingUser._id,

        email:existingUser.email,
        verified:existingUser.verified,
          role: existingUser.role, 
    },
process.env.TOKEN_SECRET,
{
    expiresIn:'8h'
})
//sending token back to the client
res
  .cookie("Authorization", "Bearer " + token, {
    expires: new Date(Date.now() + 8 * 3600000),
    httpOnly: process.env.NODE_ENV === "production",
    secure: process.env.NODE_ENV === "production",
  })
  .json({
    success: true,
    token,
    message: "logged in successfully",
  });
   } catch (error) {
    console.log(error)
   } 
}



export async function signout(req,res){
    res.clearCookie('Authorization').status(200).json({success:true,message:'logged out succesfully'})
}

export async function sendVerificationCode(req,res){
    const {email}=req.body;
    try {
        const existingUser= await userModel.findOne({email})
        if (!existingUser){
            return res.status(404).json({success: false, message:"User does not exist!"})
        }
        if (existingUser.verified){
            return res.status(401).json({success:false, message:"You are already verified!"})
        }
        const codeValue = Math.floor(Math.random() *1000000).toString()
        let  info = await transport.sendMail({
            from: process.env.NODE_CODE_SENDING_EMAIL_ADDRESS,
            to:existingUser.email,
            subject:"verification code",
            html: '<h1>' + codeValue + '</h1>'
          
        })

        if (info.accepted[0] === existingUser.email){
        const hashedCodeValue = hmacProcess(codeValue, process.env.HMAC_VERIFICATION_CODE_SECRET)
        existingUser.verificationCode= hashedCodeValue;
        existingUser.verificationCodeValidation=Date.now()
        await existingUser.save()
    console.log("User saved successfully!");
        return res.status(200).json({success:true, message:'Code sent '})
    }
        res.status(400).json({success:false, message:'Code sent failed!'})
    } catch (error) {
        console.log(error)
    }
}

export async function verifyVerificationCode(req, res){
    const { email, providedCode } = req.body;
	try {
		const { error, value } = acceptCodeSchema.validate({ email, providedCode });
		if (error) {
			return res
				.status(401)
				.json({ success: false, message: error.details[0].message });
		}

		const codeValue = providedCode.toString();
		const existingUser = await userModel.findOne({ email }).select(
			'+verificationCode +verificationCodeValidation'
		);

		if (!existingUser) {
			return res
				.status(401)
				.json({ success: false, message: 'User does not exists!' });
		}
		if (existingUser.verified) {
			return res
				.status(400)
				.json({ success: false, message: 'you are already verified!' });
		}

		if (
			!existingUser.verificationCode ||
			!existingUser.verificationCodeValidation
		) {
			return res
				.status(400)
				.json({ success: false, message: 'something is wrong with the code!' });
		}

		if (Date.now() - existingUser.verificationCodeValidation > 5 * 60 * 1000) {
			return res
				.status(400)
				.json({ success: false, message: 'code has been expired!' });
		}

		const hashedCodeValue = hmacProcess(
			codeValue,
			process.env.HMAC_VERIFICATION_CODE_SECRET
		);

		if (hashedCodeValue === existingUser.verificationCode) {
             const hashedPassword=await doHash(newPassword,12)
			existingUser.password = hashedPassword;
			existingUser.verificationCode = undefined;
			existingUser.verificationCodeValidation = undefined;
			await existingUser.save();
			return res
				.status(200)
				.json({ success: true, message: 'your account has been verified!' });
		}
		return res
			.status(400)
			.json({ success: false, message: 'unexpected occured!!' });
	} catch (error) {
		console.log(error);
	}
};

export async function changePassword(req,res){
    const {userId, verified}=req.userModel
    const {oldPassword, newPassword}= req.body
    try{
    const { error, value } = changePasswordSchema.validate({ oldPassword,newPassword });
		if (error) {
			return res
				.status(401)
				.json({ success: false, message: error.details[0].message });
		}
        if(!verified){
            return res.status(401).json({success:false, message:"You are not verified user"})
        }
        const existingUser= await userModel.findOne({_id:userId}).select('+password')
        if(!existingUser){
            return res.status(401).json({success:false, message:'User doesnot exists'})
        }
        const result= await doHashValidation(oldPassword,existingUser.password)
        if (!result){
            return res.status(401).json({success:false, message:'Invalid Credentials'})
        }
        const hashedPassword= await doHash(newPassword, 12)
        existingUser.password= hashedPassword
        await existingUser.save()
         return res.status(200).json({success:true, message:'Password updated!'})
    }catch(error){
        console.log(error)
    }
}


export async function sendForgotPasswordCode(req,res){
    const {email}=req.body;
    try {
        const existingUser= await userModel.findOne({email})
        if (!existingUser){
            return res.status(404).json({success: false, message:"User does not exist!"})
        }
     
        const codeValue = Math.floor(Math.random() *1000000).toString()
        let  info = await transport.sendMail({
            from: process.env.NODE_CODE_SENDING_EMAIL_ADDRESS,
            to:existingUser.email,
            subject:"Forgot password code",
            html: '<h1>' + codeValue + '</h1>'
          
        })

        if (info.accepted[0] === existingUser.email){
        const hashedCodeValue = hmacProcess(codeValue, process.env.HMAC_VERIFICATION_CODE_SECRET)
        existingUser.forgotPasswordCode= hashedCodeValue;
        existingUser.forgotPasswordCodeValidation=Date.now()
        await existingUser.save()
    console.log("User saved successfully!");
        return res.status(200).json({success:true, message:'Code sent '})
    }
        res.status(400).json({success:false, message:'Code sent failed!'})
    } catch (error) {
        console.log(error)
    }
}


export async function verifyForgotPasswordCode(req, res){
    const { email, providedCode,newPassword } = req.body;
	try {
		const { error, value } = acceptFpCodeSchema.validate({ email, providedCode,newPassword });
		if (error) {
			return res
				.status(401)
				.json({ success: false, message: error.details[0].message });
		}

		const codeValue = providedCode.toString();
		const existingUser = await userModel.findOne({ email }).select(
			'+forgotPasswordCode +forgotPasswordCodeValidation'
		);

		if (!existingUser) {
			return res
				.status(401)
				.json({ success: false, message: 'User does not exists!' });
		}
console.log({
  forgotPasswordCode: existingUser.forgotPasswordCode,
  forgotPasswordCodeValidation: existingUser.forgotPasswordCodeValidation
});

		if (
			!existingUser.forgotPasswordCode ||
			!existingUser.forgotPasswordCodeValidation
		) {
			return res
				.status(400)
				.json({ success: false, message: 'something is wrong with the code!' });
		}

		if (Date.now() - existingUser.forgotPasswordCodeValidation > 5 * 60 * 1000) {
			return res
				.status(400)
				.json({ success: false, message: 'code has been expired!' });
		}

		const hashedCodeValue = hmacProcess(
			codeValue,
			process.env.HMAC_VERIFICATION_CODE_SECRET
		);

		if (hashedCodeValue === existingUser.forgotPasswordCode) {
            const hashedPassword= await doHash(newPassword,12)
            existingUser.password=hashedPassword
			existingUser.forgotPasswordCode = undefined;
			existingUser.forgotPasswordCodeValidation = undefined;
			await existingUser.save();
			return res
				.status(200)
				.json({ success: true, message: 'Your password has been changed!' });
		}
		return res
			.status(400)
			.json({ success: false, message: 'unexpected occured!!' });
	} catch (error) {
		console.log(error);
	}
};

