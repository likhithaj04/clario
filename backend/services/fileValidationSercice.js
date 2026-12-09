import fs from 'fs'
import {parse} from 'csv-parse'
import {parser} from 'stream-json'
import ExcelJS from 'exceljs'
import { fileTypeFromFile } from "file-type";


//CSV VALIDATORS
const validateCSV=async(filepath)=>{
    const parser=fs.createReadStream(filepath).pipe(
          parse({
      bom: true,
      skip_empty_lines: true,
      relax_column_count: false
    })
    )

    let rowCount=0
     for await(let record of parser){
   rowCount++
    }

    if(rowCount==0){
            throw new Error("CSV file is empty.");

    }
      console.log("validated");

      return {
    valid: true,
    format: "csv",
    rowCount
  };
}

//JSON VALIDATORS

const validateJSON=async(filepath)=>{
    const input=fs.createReadStream(filepath)
    const jsonParser=input.pipe(parser())

    let hasToken=false

    for await(const token of jsonParser){
        hasToken=true
    }
 if (!hasTokens) {
    throw new Error("JSON file is empty.");
  }
  console.log("validated");

  return {
    valid: true,
    format: "json"
  };
}


//XLXS VALIDATORS
const validateXLSX=async(filepath)=>{
    const workbookReader=new ExcelJS.stream.xlsx.WorkbookReader(filepath,{
        worksheets: "emit",
      sharedStrings: "cache",
      hyperlinks: "ignore",
      styles: "ignore"
    })

  let sheetCount = 0;

  for await (const worksheet of workbookReader) {
    sheetCount++;

    for await (const row of worksheet) {
      // Read rows without storing the entire workbook.
    }
  }

  if (sheetCount === 0) {
    throw new Error("Excel workbook contains no worksheets.");
  }
  console.log("validated");
  

  return {
    valid: true,
    format: "xlsx",
    sheetCount
  };
}

//check xlxs against its zip signature
const checkBinarySignature=async(filepath,extension)=>{
    const detected=await fileTypeFromFile(filepath)

    if(extension==='.xlxs'){
        if (!detected || detected.ext !== "zip") {
      throw new Error("Invalid XLSX file signature.");
    }
}
return detected;
}


export const validateUploadedFile = async (filePath, extension) => {
  switch (extension) {
    case ".csv":
      return await validateCSV(filePath);

    case ".json":
      return await validateJSON(filePath);

    case ".xlsx":
      await checkBinarySignature(filePath, extension);
      return await validateXLSX(filePath);

    default:
      throw new Error("Unsupported file format.");
  }
};

export default validateUploadedFile;