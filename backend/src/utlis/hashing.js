import bcrypt, { compare } from 'bcryptjs'
import  {createHmac } from 'crypto'

 export const doHash=async(value,saltValue)=>{
const result= await bcrypt.hash(value,saltValue)
return result

}


export const doHashValidation= async(value,hashed)=>{
    const result= await compare(value,hashed);
    return result
}

export const hmacProcess = (value,key)=>{
    const result =createHmac ('sha256', key).update(value).digest('hex')
    return result
}