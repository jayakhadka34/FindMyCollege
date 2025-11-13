import Joi from 'joi'
import joi from 'joi'
export const signupSchema=joi.object({
    email: joi.string().min(6).max(60).required().email({
        tlds: { allow: ['com','net']}
    }),
    password:joi.string()
    .required()
    .pattern(new RegExp('^[a-zA-Z0-9@#$%^&*]{6,30}$'))
})

export const signinSchema=joi.object({
    email: joi.string().min(6).max(60).required().email({
        tlds:{allow:['com','net']}
    
    }),
    password:joi.string()
    .required()
    .pattern(new RegExp('^[a-zA-Z0-9@#$%^&*]{6,30}$'))
})
export const acceptCodeSchema = Joi.object({
    email: joi.string().min(6).max(60).required().email({
        tlds: { allow: ['com','net']}
    }),
    providedCode: Joi.number().required()
})
export const changePasswordSchema = joi.object({
    newPassword:joi.string().required().pattern(new RegExp('^[a-zA-Z0-9@#$%^&*]{6,30}$')),
    oldPassword:joi.string().required().pattern(new RegExp('^[a-zA-Z0-9@#$%^&*]{6,30}$')),
    
})

export const acceptFpCodeSchema= joi.object({
    email: joi.string().min(6).max(60).required().email({
        tlds:{allow:['com','net']}
    
    }),
    providedCode: Joi.number().required(),
       newPassword:joi.string().required().pattern(new RegExp('^[a-zA-Z0-9@#$%^&*]{6,30}$')),
})