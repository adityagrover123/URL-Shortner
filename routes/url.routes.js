import express from "express"
import {nanoid} from "nanoid"
import {shortenPostRequestBodySchema} from "../validation/request.validation.js"
import {urlsTable} from "../models/index.js"
import {ensureAuthenticated} from "../middleware/auth.middleware.js"
import {db} from "../db/index.js"
// import { urlsTable } from '../models/url.model.js'
import { and, eq } from 'drizzle-orm'
const router=express.Router();
router.post('/shorten', ensureAuthenticated,async function (req,res){
    const validationResult=await shortenPostRequestBodySchema.safeParseAsync(req.body)
    if(validationResult.error){
        return res.status(400).json({
            error: validationResult.error
        })
    }
    const {url,code}=validationResult.data;
    const shortCode=code?? nanoid(5)
    const [result] =await db.insert(urlsTable).values({
        shortCode:shortCode,
        target:url,
        userId:req.user.id
    }).returning({
        id:urlsTable.id,
        shortCode:urlsTable.shortCode,
        target:urlsTable.target
    })
    console.log(result)
    return res.status(201).json({
        id:result.id,
        shortCode:result.shortCode,
        target:result.target
    })

})
router.get('/codes',ensureAuthenticated,async function (req,res){
    console.log(req.user)
    const codes=await db.select().from(urlsTable).where(eq(urlsTable.userId,req.user.id))
    return res.json({codes})
})
router.delete('/:id',ensureAuthenticated,async function(req,res){
    const id=req.params.id;
    await db.delete(urlsTable).where(and(eq(urlsTable.id,id),eq(urlsTable.userId,req.user.id)))
    return res.status(200).json({deleted: true})
})
router.get('/:shortcode',async function(req,res){
    const code=req.params.shortcode
   const [result]= await db.select({
        target:urlsTable.target
    }).from(urlsTable).where(eq(urlsTable.shortCode,code))
    if(!result){
       return res.status(404).json({
            error:"Invalid URL"
        })
    }
    console.log(result)
    return res.redirect(result.target)

})

export default router