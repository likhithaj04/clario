
import fs from "fs/promises";
import { PDFParse } from "pdf-parse";

const extractPDF = async (filePath) => {
    let parser;

    console.log("hit");
    

    try {
        const buffer = await fs.readFile(filePath);

        parser = new PDFParse({
            data: buffer
        });

        const result = await parser.getText();

        return {
            text: result.text,
            metadata: {
                format: "pdf",
                pageCount: result.total,
                characterCount: result.text.length
            }
        };

    } catch (error) {
        throw new Error(`PDF extraction failed: ${error.message}`);

    } finally {
        if (parser) {
            await parser.destroy();
        }
    }
};

export default extractPDF;
