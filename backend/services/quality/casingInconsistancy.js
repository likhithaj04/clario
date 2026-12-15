
import isMissingValue from "./isMissingValue.js";

const detectCasingIssues = (rows) => {
    const issues = [];
    const columnValues = new Map();

    rows.forEach((row, rowIndex) => {
        Object.entries(row).forEach(([column, value]) => {
            if (isMissingValue(value) || typeof value !== "string") {
                return;
            }

            const trimmedValue = value.trim();

            if (!columnValues.has(column)) {
                columnValues.set(column, []);
            }

            columnValues.get(column).push({
                row: rowIndex + 1,
                value: trimmedValue
            });
        });
    });

    columnValues.forEach((entries, column) => {
        const groups = new Map();

        entries.forEach(entry => {
            const normalized = entry.value.toLowerCase();

            if (!groups.has(normalized)) {
                groups.set(normalized, []);
            }

            groups.get(normalized).push(entry);
        });

        groups.forEach(group => {
            const variants = [
                ...new Set(group.map(entry => entry.value))
            ];

            if (variants.length <= 1) return;

            const counts = new Map();

            group.forEach(entry => {
                counts.set(
                    entry.value,
                    (counts.get(entry.value) || 0) + 1
                );
            });

            const suggestedValue = [...counts.entries()]
                .sort((a, b) => b[1] - a[1])[0][0];

            // Step 4: Flag only cells that differ from suggested casing
            group.forEach(entry => {
                if (entry.value === suggestedValue) return;

                issues.push({
                    row: entry.row,
                    column,
                    value: entry.value,
                    issueType: "casing_inconsistency",
                    message: `Inconsistent casing found in ${column}`,
                    suggestedValue
                });
            });
        });
    });

    return issues;
};

export default detectCasingIssues;
