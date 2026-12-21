import fs from "fs/promises";

const extractTXT = async (filePath) => {
    try {
        const text = await fs.readFile(filePath, "utf-8");

        return {
            text,
            metadata: {
                format: "txt",
                characterCount: text.length
            }
        };

    } catch (error) {
        throw new Error(`TXT extraction failed: ${error.message}`);
    }
};

export default extractTXT;