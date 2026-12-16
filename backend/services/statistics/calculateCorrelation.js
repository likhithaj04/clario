import * as ss from "simple-statistics";
import isMissingValue from "../quality/isMissingValue.js";

const calculateCorrelation = (rows, numericColumns) => {
    const matrix = [];
    const pairCounts = [];

    for (let i = 0; i < numericColumns.length; i++) {
        const row = [];
        const countRow = [];

        for (let j = 0; j < numericColumns.length; j++) {

            const columnA = numericColumns[i];
            const columnB = numericColumns[j];

            const pairedValues = rows
                .map(record => ({
                    a: record[columnA],
                    b: record[columnB]
                }))
                .filter(({ a, b }) =>
                    !isMissingValue(a) &&
                    !isMissingValue(b) &&
                    Number.isFinite(Number(a)) &&
                    Number.isFinite(Number(b))
                );

            const valuesA = pairedValues.map(item => Number(item.a));
            const valuesB = pairedValues.map(item => Number(item.b));

            let correlation = null;

            const hasVariationA = new Set(valuesA).size > 1;
            const hasVariationB = new Set(valuesB).size > 1;

            if (
                valuesA.length >= 2 &&
                hasVariationA &&
                hasVariationB
            ) {
                correlation = Number(
                    ss.sampleCorrelation(valuesA, valuesB).toFixed(3)
                );
            }

            row.push(correlation);
            countRow.push(pairedValues.length);
        }

        matrix.push(row);
        pairCounts.push(countRow);
    }

    return {
        columns: numericColumns,
        matrix,
        pairCounts
    };
};

export default calculateCorrelation;