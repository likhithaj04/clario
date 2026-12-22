
import extractDOCX from "./extractors/extractDOCX.js";
import extractPDF from "./extractors/extractPDF.js";
import extractTXT from "./extractors/extractTXT.js";

import parseDocument from "./parsers/parseDocument.js";
import segmentContent from "./segmentContent.js";

import discoverDocumentStructure from "./discoverDocumentStructure.js";
import transformExtractedData from "./tranformExtractedData.js";
import analyzeRows from "../profiling/analyseRows.js";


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

    // Normalize extracted document text
    const parsedData = parseDocument(extractedData);

    // Divide document into segments
    const segmentedData = segmentContent(parsedData);

    // LLM discovers structure and extracts records
    const llmResult = await discoverDocumentStructure(
        segmentedData.segments
    );

    // Convert LLM output into the existing dataset format
    const extractedStructure = transformExtractedData(llmResult);
const analysis = await analyzeRows(extractedStructure.rows);

console.log(analysis);


    return {
        ...extractedStructure,
    analysis
    };
};

export default processDocument;
