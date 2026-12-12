
import isMissingValue from "./isMissingValue.js";

const detectCasingIssues = (rows) => {
    const issues = [];

    const columnValues = new Map();

    // Collect unique values from each column
    rows.forEach((row) => {
        Object.entries(row).forEach(([column, value]) => {
            if (isMissingValue(value) || typeof value !== "string") {
                return;
            }

            if (!columnValues.has(column)) {
                columnValues.set(column, new Set());
            }

            columnValues.get(column).add(value.trim());
        });
    });

    // Find values that differ only by casing
    columnValues.forEach((values, column) => {
        const groups = new Map();

        values.forEach((value) => {
            const normalized = value.toLowerCase();

            if (!groups.has(normalized)) {
                groups.set(normalized, []);
            }

            groups.get(normalized).push(value);
        });

        groups.forEach((variants) => {
            if (variants.length > 1) {
                issues.push({
                    column,
                    values: variants,
                    issueType: "casing_inconsistency",
                    message: `Inconsistent casing found in ${column}`,
                    suggestedValue: variants[0]
                });
            }
        });
    });

    return issues;
};

export default detectCasingIssues;
