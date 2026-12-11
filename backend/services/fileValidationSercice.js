import { fileTypeFromFile } from "file-type";
import csvProcessor from './csvProcessor.js';
import jsonProcessor from './jsonProcessor.js';
import xlxsProcessor from "./xlxsProcessor.js";



//check xlxs against its zip signature
const checkBinarySignature = async (filepath, extension) => {
  const detected = await fileTypeFromFile(filepath);

  if (extension === ".xlsx") {
    if (!detected || detected.ext !== "xlsx") {
      throw new Error("Invalid XLSX file signature.");
    }
  }

  return detected;
};

export const validateUploadedFile = async (filePath, extension) => {
  switch (extension) {
    case ".csv":
      return await csvProcessor(filePath);

    case ".json":
      return await jsonProcessor(filePath);
    
    case ".xlsx":
      await checkBinarySignature(filePath, extension);
      return await xlxsProcessor(filePath);

    default:
      throw new Error("Unsupported file format.");
  }
};

export default validateUploadedFile;