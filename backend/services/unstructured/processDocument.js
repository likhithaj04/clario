import extractDOCX from "./extractors/extractDOCX.js";
import extractPDF from "./extractors/extractPDF.js";
import extractTXT from "./extractors/extractTXT.js";
import parseDocument from "./parsers/parseDocument.js";

const processDocument = async (filePath, format) => {
    let extractedData;

    switch (format.toLowerCase()) {
        case "txt":
            extractedData = await extractTXT(filePath);
            break;

        case "pdf":
            extractedData = await extractPDF(filePath);
            break;

        case "docx":
            extractedData = await extractDOCX(filePath);
            break;

        default:
            throw new Error("Unsupported document format");
    }

    const parsedData = parseDocument(extractedData);

    return parsedData;
};

export default processDocument;