import inferDataType  from "./inferDataType.js"
import isMissingValue from "../quality/isMissingValue.js";

const profileDataset = (rows) => {
    if (!rows || rows.length === 0) {
        return {};
    }

    const columns = Object.keys(rows[0]);

    const profile = {};

       for (const column of columns) {

        // 1. Extract column values
        const values = rows.map(row => row[column]);

        //  Infer datatype
        const datatype = inferDataType(values);


         const missingCount = values.filter(isMissingValue).length;


        //  unique values
       const uniqueCount = new Set(values.filter(value => !isMissingValue(value))).size;

        // 5. Store column profile
        profile[column] = {
            datatype,
            totalCount: values.length,
            missingCount,
            uniqueCount,
            validCount: values.length - missingCount
        };
    }

    return profile;
};

export default profileDataset