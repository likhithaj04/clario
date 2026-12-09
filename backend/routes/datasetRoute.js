import { Router } from 'express'
import upload from '../Middleware/uploadMiddleware.js'
import uploadDataset from '../services/uploadDatasetService.js'
import validateUploadedFile from '../services/fileValidationSercice.js'
import path from 'path'

const router = Router()



router.post("/dataset", upload.single("dataset"), async (req, res) => {
    try {
        //    console.log("hit");
        // console.log("Body:", req.body);
        // console.log("File:", req.file);   

        const result = await validateUploadedFile(
            req.file.path,
            path.extname(req.file.originalname).toLowerCase()
        )


        if (!result.valid) {
            return res.status(400).json({
                message: result.message
            })
        }

        const uploadResult = await uploadDataset(req)

        return res.status(200).json(uploadResult)

    } catch (err) {
        console.error(err)
        return res.status(500).json({
            message: "Upload validation failed"
        })

    }


})

export default router