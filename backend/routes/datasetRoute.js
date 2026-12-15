import { Router } from 'express'
import upload from '../Middleware/uploadMiddleware.js'
// import uploadDataset from '../services/uploadDatasetService.js'
import validateUploadedFile from '../services/fileValidationSercice.js'
import path from 'path'
import prisma from '../config/dbConfig.js'
import verifyToken from '../Middleware/verifytoken.js'
import processDataSet from '../services/profiling/processDataType.js'
// import report from '../services/ReportService.js'

const router = Router()



router.post("/dataset", verifyToken, upload.single("dataset"), async (req, res) => {
    try {
        //    console.log("hit");
        // console.log("Body:", req.body);
        // console.log("File:", req.file);   
        const file=req.file
        const userId=req.user.id

        // console.log(file,id);
        

        const result = await validateUploadedFile(
            req.file.path,
            path.extname(req.file.originalname).toLowerCase()
        )

        console.log(result);
        
         
        if (!result.valid) {
            return res.status(400).json({
                message: result.message
            })
        }


        const processingResult=await processDataSet(result)
console.log("processing result",JSON.stringify(processingResult, null, 2));
  
// const Analysisreport=await report(processingResult)
// console.log(Analysisreport);

    const metaData = await prisma.dataSet.create({
    data: {
        originalName: file.originalname,
        fileName: file.filename,
        path: file.path,
        fileType: path.extname(file.originalname).toLowerCase(),
        fileSize: BigInt(file.size),
        userId
    }
});

return res.status(201).json({
    success: true,
    message: "File uploaded and processed successfully",

    data: {
        dataset: {
            id: metaData.id,
            fileName: metaData.originalName,
            fileType: result.metadata.format,
            fileSize: file.size,
            uploadedAt: metaData.uploadedAt
        },

        parsedData: result.metadata.format === "xlsx"
            ? result.sheets
            : {
                columns: result.columns,
                rows: result.rows
            },

        analysis: processingResult.analysis,

        // report: Analysisreport
    }
});
    } catch (err) {
        console.error(err)
        return res.status(500).json({
            message: "Upload validation failed"
        })

    }


})

export default router