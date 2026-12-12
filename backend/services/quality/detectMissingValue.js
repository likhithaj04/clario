import isMissingValue from "./isMissingValue.js"

const detectMissingValue=(rows)=>{
   const issues=[]

   rows.forEach((row,rowIndex)=>{

    Object.entries(row).forEach(([column, value]) => {
            if (isMissingValue(value)) {
                issues.push({
                    row: rowIndex + 1,
                    column,
                    value,
                    issueType: "missing_value",
                    message: `Missing value found in ${column}`
                });

            }

        });

    });

    return issues
}

export default detectMissingValue;