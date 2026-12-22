
import { Router } from "express";
import upload from "../Middleware/uploadMiddleware.js";
import validateUploadedFile from "../services/fileValidationSercice.js";
import identifyFileCategory from "../services/identifyFileCategory.js";
import path from "path";
import prisma from "../config/dbConfig.js";
import verifyToken from "../Middleware/verifytoken.js";
import processDataSet from "../services/profiling/processDataType.js";
import processDocument from "../services/unstructured/processDocument.js";

const router = Router();

router.post(
    "/dataset",
    verifyToken,
    upload.single("dataset"),
    async (req, res) => {
        try {
            const file = req.file;
            const userId = req.user.id;

            if (!file) {
                return res.status(400).json({
                    message: "Please upload a file."
                });
            }

            // 1. Identify file category and format
            const { category, format } = identifyFileCategory(file);

            let processingResult;
            let parsedData;
            let fileType;

            // 2. Route to the respective processing pipeline
            if (category === "structured") {

                // Validate structured files
                const result = await validateUploadedFile(
                    file.path,
                    path.extname(file.originalname).toLowerCase()
                );

                if (!result.valid) {
                    return res.status(400).json({
                        message: result.message
                    });
                }

                // Process structured dataset
                processingResult = await processDataSet(result);

                // Prepare parsed data
                parsedData = result.metadata.format === "xlsx"
                    ? result.sheets
                    : {
                        columns: result.columns,
                        rows: result.rows
                    };

                fileType = result.metadata.format;

            } else if (category === "unstructured") {

                // Process PDF, DOCX or TXT
                processingResult = await processDocument(
                    file.path,
                    format
                );

                parsedData = processingResult;
                fileType = format;

            } else {
                return res.status(400).json({
                    message: "Unsupported file category."
                });
            }

            // 3. Store common file metadata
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

            // 4. Return response
            return res.status(201).json({
                success: true,
                message: "File uploaded and processed successfully",

                data: {
                    category,

                    dataset: {
                        id: metaData.id,
                        fileName: metaData.originalName,
                        fileType,
                        fileSize: file.size,
                        uploadedAt: metaData.uploadedAt
                    },

                    parsedData,

                    // Return analysis for BOTH pipelines
                    analysis: processingResult.analysis
                }
            });

        } catch (err) {
            console.error("Dataset processing error:", err);

            return res.status(500).json({
                message: "File processing failed",
                error: err.message
            });
        }
    }
);

export default router;
