import { detectType } from "../profiling/inferDataType.js";
import isMissingValue from "./isMissingValue.js";

const detectTypeMismatch=(rows,profile)=>{
   //profile from profileDataset 

   const issues=[]

   rows.forEach((row,rowIndex)=>{

    Object.entries(row).forEach(([column,value])=>{
          if (isMissingValue(value)) {
                return;
            }

         const expectedType = profile[column].datatype.inferredType;
            const actualType = detectType(value);
      if (actualType !== expectedType) {

                issues.push({
                    row: rowIndex + 1,
                    column,
                    value,
                    expectedType,
                    actualType,
                    issueType: "type_mismatch",
                    message: `Expected ${expectedType}, but found ${actualType}`
                });

            }
    })
   })
   return issues
}

export default detectTypeMismatch;