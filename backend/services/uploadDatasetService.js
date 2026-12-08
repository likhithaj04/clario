
const uploadDataset=(req,res)=>{
    try{
        if(!req.file){
             return res.status(400).json({
                success: false,
                message: "Please upload a file."
            });
        }
       
         res.status(201).json({
            success: true,
            message: "File uploaded successfully.",
            data: {
                originalName: req.file.originalname,
                storedName: req.file.filename,
                fileSize: req.file.size,
                filePath: req.file.path
            }
        });


    }catch (error) {
        res.status(500).json({
            success: false,
            message: "Upload failed."
        });
    }
}

export default uploadDataset