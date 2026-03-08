import jwt from "jsonwebtoken"
import "dotenv/config"
import {tokenBodyValidator} from "../validation/token.validation.js"
import { log } from "console";
const JWT_SECRET=process.env.JWT_SECRET_KEY
export async function createUserToken(payload){
    const validationResult=await tokenBodyValidator.safeParseAsync(payload);
    // if(validationResult.error){

    // }
    const token=jwt.sign(payload,JWT_SECRET);
    console.log(token)
    return token;
} 
export function validateUserToken(token){
    try{
        const payload=jwt.verify(token,JWT_SECRET)
console.log(payload)
return  payload
    }catch(err){
        return null
    }

}