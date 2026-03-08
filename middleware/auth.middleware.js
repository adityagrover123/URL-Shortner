import { error } from "console";
import {validateUserToken} from '../utils/token.js'
/**
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 * @param {import("express").NextFunction} next
 */
export function AuthenticationMiddleware(req,res,next){
const authHeader=req.headers['authorization'];
if(!authHeader){
    return next();
}
if(!authHeader.startsWith('Bearer')){
    return res.status(400).json({
        error: " Invalid token"
    })
}
const [first,token]=authHeader.split(' ');
console.log(token)
const payload=validateUserToken(token)
console.log(payload)
req.user=payload;
next()
}
/**
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 * @param {import("express").NextFunction} next
 */

export function ensureAuthenticated(req,res,next){
    
    if(!req.user|| !req.user.id){
        return res.status(401).json({error:"you must be logged in to access this resource"})
    }
    next()
}