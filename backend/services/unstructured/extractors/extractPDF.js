import fs from "fs/promises";
import pdf from "pdf-parse";

const extractPDF = async (filePath) => {
    try {
        const buffer = await fs.readFile(filePath);

        const data = await pdf(buffer);

        return {
            text: data.text,
            metadata: {
                format: "pdf",
                pageCount: data.numpages,
                characterCount: data.text.length
            }
        };

    } catch (error) {
        throw new Error(`PDF extraction failed: ${error.message}`);
    }
};

export default extractPDF;