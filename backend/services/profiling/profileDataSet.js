import { inferDataType } from "./inferDataType";

const profileDataset=(rows)=>{

 const columns = Object.keys(rows[0]);

    const profile = {};

       for (const column of columns) {

        // 1. Extract column values
        const values = rows.map(row => row[column]);

        //  Infer datatype
        const datatype = inferDataType(values);

        // missing values
        const missingCount = values.filter(
            value =>
                value === null ||
                value === undefined ||
                String(value).trim() === "" ||
                String(value).trim().toLowerCase() === "n/a"
        ).length;

        //  unique values
        const uniqueCount = new Set(
            values.filter(
                value => value !== null && value !== undefined
            )
        ).size;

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