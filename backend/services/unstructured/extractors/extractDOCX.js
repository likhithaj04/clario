
import fs from "fs/promises";
import mammoth from "mammoth";

const extractDOCX = async (filePath) => {
    try {
        const buffer = await fs.readFile(filePath);

        const result = await mammoth.convertToHtml({ buffer });

        const textResult = await mammoth.extractRawText({ buffer });

        return {
            text: textResult.value,
            metadata: {
                format: "docx",
                characterCount: textResult.value.length,
                messages: result.messages
            }
        };

    } catch (error) {
        throw new Error(`DOCX extraction failed: ${error.message}`);
    }
};

export default extractDOCX;
