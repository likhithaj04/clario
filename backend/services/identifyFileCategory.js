import path from "path";

const identifyFileCategory = (file) => {
    const extension = path.extname(file.originalname).toLowerCase();

    const structuredFormats = [".csv", ".xlsx", ".json"];
    const unstructuredFormats = [".pdf", ".docx", ".txt"];

    if (structuredFormats.includes(extension)) {
        return {
            format: extension.slice(1),
            category: "structured"
        };
    }

    if (unstructuredFormats.includes(extension)) {
        return {
            format: extension.slice(1),
            category: "unstructured"
        };
    }

    throw new Error("Unsupported file format");
};

export default identifyFileCategory;