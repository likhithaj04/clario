
const parseDocument = (extractedData) => {
    if (!extractedData || typeof extractedData.text !== "string") {
        throw new Error("Invalid extracted document content");
    }

    const text = extractedData.text
        .replace(/\r\n/g, "\n")
        .replace(/\r/g, "\n")
        .trim();

    if (!text) {
        throw new Error("The document contains no readable text");
    }

    const lines = text
        .split("\n")
        .map(line => line.trim())
        .filter(Boolean);

    return {
        text,
        lines,
        metadata: {
            ...extractedData.metadata,
            lineCount: lines.length
        }
    };
};

export default parseDocument;
