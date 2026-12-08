import {Router} from 'express'
import upload from '../Middleware/uploadMiddleware.js'
import uploadDataset from '../services/uploadDatasetService.js'

const router=Router()



router.post("/dataset",upload.single("dataset"),async(req,res)=>{
   console.log("hit");
console.log("Body:", req.body);
console.log("File:", req.file);   
    const result= await uploadDataset(req,res)
    return result
 
    
})

export default router