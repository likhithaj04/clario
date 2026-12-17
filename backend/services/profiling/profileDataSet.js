
import inferDataType from "./inferDataType.js";
import isMissingValue from "../quality/isMissingValue.js";
import calculateStats from "../statistics/numericStatistics.js";
import calculateCategoricalStats from "../statistics/categoricalStatistics.js";

const NEAR_CONSTANT_THRESHOLD = 95;

const profileDataset = (rows) => {
    if (!rows || rows.length === 0) {
        return {};
    }

    const columns = Object.keys(rows[0]);

    const profile = {};

    for (const column of columns) {

        // 1. Extract column values
        const values = rows.map(row => row[column]);

        // 2. Infer datatype
        const datatype = inferDataType(values);

        // 3. Missing values
        const missingCount = values.filter(isMissingValue).length;

        const totalCount = values.length;
        const validValues = values.filter(value => !isMissingValue(value));
        const validCount = validValues.length;

        const missingPercentage = Number(
            ((missingCount / totalCount) * 100).toFixed(2)
        );

        // 4. Unique values
        const uniqueCount = new Set(validValues).size;

        // 5. Cardinality ratio
        const cardinalityRatio = validCount > 0
            ? Number((uniqueCount / validCount).toFixed(3))
            : 0;

        // 6. Constant and near-constant detection
        const isConstant = validCount > 0 && uniqueCount === 1;

        const frequencyMap = new Map();

        validValues.forEach(value => {
            frequencyMap.set(
                value,
                (frequencyMap.get(value) || 0) + 1
            );
        });

        const highestFrequency = frequencyMap.size > 0
            ? Math.max(...frequencyMap.values())
            : 0;

        const dominantValuePercentage = validCount > 0
            ? Number(((highestFrequency / validCount) * 100).toFixed(2))
            : 0;

        const isNearConstant =
            !isConstant &&
            validCount > 1 &&
            dominantValuePercentage >= NEAR_CONSTANT_THRESHOLD;

        // 7. Calculate statistics
        const numericStats =
            datatype.inferredType === "number"
                ? calculateStats(values)
                : null;

        const categoricalStats =
            ["string", "boolean"].includes(datatype.inferredType)
                ? calculateCategoricalStats(values)
                : null;

        // 8. Store column profile
        profile[column] = {
            datatype,
            totalCount,
            missingCount,
            missingPercentage,
            validCount,
            uniqueCount,
            cardinalityRatio,
            isConstant,
            isNearConstant,
            dominantValuePercentage,
            numericStats,
            categoricalStats
        };
    }

    return profile;
};

export default profileDataset;
