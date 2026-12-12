
import isMissingValue from "./isMissingValue.js";

const detectFormattingIssues = (rows) => {
    const issues = [];

    rows.forEach((row, rowIndex) => {
        Object.entries(row).forEach(([column, value]) => {

            if (isMissingValue(value) || typeof value !== "string") {
                return;
            }

            const trimmedValue = value.trim();

            if (value !== trimmedValue) {
                issues.push({
                    row: rowIndex + 1,
                    column,
                    value,
                    issueType: "formatting_inconsistency",
                    message: "Extra whitespace found",
                    suggestedValue: trimmedValue
                });
            }
        });
    });

    return issues;
};

export default detectFormattingIssues;
