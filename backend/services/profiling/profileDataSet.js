import inferDataType  from "./inferDataType.js"
import isMissingValue from "../quality/isMissingValue.js";
import calculateStats from "../statistics/numericStatistics.js";
import calculateCategoricalStats from "../statistics/categoricalStatistics.js";
import calculateCategoricalStats from "../statistics/categoricalStatistics.js";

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

       const numericStats =datatype.inferredType === "number" ? calculateStats(values): null;

       const categoricalStats= ["string", "boolean"].includes(datatype.inferredType)? calculateCategoricalStats(values): null;

        // 5. Store column profile
        profile[column] = {
            datatype,
            totalCount: values.length,
            missingCount,
            uniqueCount,
            validCount: values.length - missingCount,
            numericStats,
            categoricalStats

        };
    }

    return profile;
};

export default profileDataset