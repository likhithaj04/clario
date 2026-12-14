
import isMissingValue from "./isMissingValue.js";

const getPercentile = (sortedValues, percentile) => {
    const index = (sortedValues.length - 1) * percentile;

    const lowerIndex = Math.floor(index);
    const upperIndex = Math.ceil(index);

    const weight = index - lowerIndex;

    return (
        sortedValues[lowerIndex] * (1 - weight) +
        sortedValues[upperIndex] * weight
    );
};

const detectOutliers = (rows, profile) => {
    const issues = [];

    const columns = Object.keys(profile);

    columns.forEach(column => {
        const inferredType = profile[column].datatype.inferredType;

        if (inferredType !== "number") return;

        const values = rows
            .map(row => row[column])
            .filter(value => !isMissingValue(value))
            .map(Number)
            .filter(Number.isFinite)
            .sort((a, b) => a - b);

        // Need enough values to calculate meaningful quartiles
        if (values.length < 4) return;

        const Q1 = getPercentile(values, 0.25);
        const Q3 = getPercentile(values, 0.75);

        const IQR = Q3 - Q1;

        const lowerBound = Q1 - (1.5 * IQR);
        const upperBound = Q3 + (1.5 * IQR);

        rows.forEach((row, rowIndex) => {
            const value = row[column];

            if (isMissingValue(value)) return;

            const numericValue = Number(value);

            if (!Number.isFinite(numericValue)) return;

            if (
                numericValue < lowerBound ||
                numericValue > upperBound
            ) {
                issues.push({
                    row: rowIndex + 1,
                    column,
                    value,
                    lowerBound,
                    upperBound,
                    issueType: "outlier",
                    message: `Value is outside the expected range for ${column}`
                });
            }
        });
    });

    return issues;
};

export default detectOutliers;
