
import * as ss from "simple-statistics";
import isMissingValue from "../quality/isMissingValue.js";

// Classify correlation strength
const getCorrelationStrength = (value) => {
    if (value === null) return "unavailable";

    const strength = Math.abs(value);

    if (strength < 0.2) return "very weak";
    if (strength < 0.4) return "weak";
    if (strength < 0.6) return "moderate";
    if (strength < 0.8) return "strong";

    return "very strong";
};

// Identify correlation direction
const getCorrelationDirection = (value) => {
    if (value === null) return "unavailable";
    if (value === 0) return "none";

    return value > 0 ? "positive" : "negative";
};

const calculateCorrelation = (rows, numericColumns) => {
    const matrix = [];
    const spearmanMatrix = [];
    const pairCounts = [];
    const rankedPairs = [];

    for (let i = 0; i < numericColumns.length; i++) {
        const row = [];
        const spearmanRow = [];
        const countRow = [];

        for (let j = 0; j < numericColumns.length; j++) {

            const columnA = numericColumns[i];
            const columnB = numericColumns[j];

            // Get valid paired values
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

            let pearson = null;
            let spearman = null;

            const hasVariationA = new Set(valuesA).size > 1;
            const hasVariationB = new Set(valuesB).size > 1;

            if (
                valuesA.length >= 2 &&
                hasVariationA &&
                hasVariationB
            ) {
                const pearsonResult = ss.sampleCorrelation(
                    valuesA,
                    valuesB
                );

                const spearmanResult = ss.sampleRankCorrelation(
                    valuesA,
                    valuesB
                );

                pearson = Number.isFinite(pearsonResult)
                    ? Number(pearsonResult.toFixed(3))
                    : null;

                spearman = Number.isFinite(spearmanResult)
                    ? Number(spearmanResult.toFixed(3))
                    : null;
            }

            row.push(pearson);
            spearmanRow.push(spearman);
            countRow.push(pairedValues.length);

            // Store each unique pair only once
            if (i < j && pearson !== null) {
                rankedPairs.push({
                    columnA,
                    columnB,
                    pearson,
                    spearman,
                    strength: getCorrelationStrength(pearson),
                    direction: getCorrelationDirection(pearson),
                    pairCount: pairedValues.length
                });
            }
        }

        matrix.push(row);
        spearmanMatrix.push(spearmanRow);
        pairCounts.push(countRow);
    }

    // Rank pairs by absolute Pearson correlation
    rankedPairs.sort(
        (a, b) => Math.abs(b.pearson) - Math.abs(a.pearson)
    );

    // Add ranking position
    rankedPairs.forEach((pair, index) => {
        pair.rank = index + 1;
    });

    return {
        columns: numericColumns,
        matrix,
        spearmanMatrix,
        pairCounts,
        rankedPairs
    };
};

export default calculateCorrelation;
