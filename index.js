import express from 'express'
import userRouter from './routes/user.routes.js'
import urlRouter from './routes/url.routes.js'
import {AuthenticationMiddleware} from "./middleware/auth.middleware.js"
const app=express();
const PORT=process.env.port || 8000
import 'dotenv/config'
app.use(express.json())
// app.use('/',(req,res)=>{
//     res.status(200).json({
//         message: "server is running"
//     })
// })
app.use(AuthenticationMiddleware)
app.use('/user',userRouter)
app.use(urlRouter)
app.listen(PORT,()=>{
    console.log(`server is running at PORT ${PORT}`);
    
}) 
