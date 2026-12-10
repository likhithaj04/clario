import 'dotenv/config';
import express from 'express'
import cors from 'cors'
import uploadRouter from './routes/datasetRoute.js'
import userRouter from './routes/userRoute.js'
import cookieParser from 'cookie-parser'


const app=express()

const origin=process.env.ORIGIN

app.use(cors({origin:origin,credentials:true}))
app.use(express.json())
app.use(cookieParser())
app.use("/app",uploadRouter)
app.use("/user",userRouter)

const port=process.env.port || 3000
app.listen(port,()=>{
    console.log(`server connected at port ${port}`);
    
})