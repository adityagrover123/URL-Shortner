import express from  'express'  
import {signUpBodyRequest,loginPostRequest} from "../validation/request.validation.js"
import {createUser, getUserNyEmail} from "../services/user.service.js"
import {hashPassword} from "../utils/hash.js"
import { createUserToken } from '../utils/token.js'
const router=express.Router();
router.post('/signup',async (req,res)=>{
    // const {firstName,lastName,email,password}=req.body;
const validationResult=await signUpBodyRequest.safeParseAsync(req.body);
if(validationResult.error){
   return  res.status(400).json({
        error: validationResult.error.format()
    })
}
const {firstname,lastName,email,password}=validationResult.data;

    if(!firstname) return res.status(400).json({
        messaage: "required first name"
    })
    const existingUser=await getUserNyEmail(email)
    if(existingUser){
       return res.status(400).json({
            error: `User with this ${email} already exists `
        })
    }
   const user=await createUser(email,firstname,lastName,password)
   console.log(user)
   res.status(201).json({
    message: "succcess"
   })
})

router.post('/login',async (req,res)=>{
    const validationResult=await loginPostRequest.safeParseAsync(req.body);
    if(validationResult.error){
        return res.status(400).json({
            err: "Please enter valid email and password"
        })
    }
    const {email,password}=validationResult.data;
    const user=await getUserNyEmail(email);
    console.log(user)
    console.log(user.salt)
    const {hashedPassword :hashedPassword}= hashPassword(password,user.salt)
    console.log(user.password)
    console.log(hashedPassword)
    if(user.password !=hashedPassword){
       return res.status(401).json({
            err: "Un authorized "
        })
    }
    // const token=jwt.sign({id:user.id},process.env.JWT_SECRET_KEY)
    const token=await createUserToken({id:user.id})
    console.log(token)
    res.status(200).json({token})
})

export default router;
