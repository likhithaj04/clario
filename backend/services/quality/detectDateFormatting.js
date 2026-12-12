
import isMissingValue from "./isMissingValue.js";

const detectDateFormat = (value) => {
    if (typeof value !== "string") {
        return null;
    }

    const trimmed = value.trim();

    if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
        return "YYYY-MM-DD";
    }

    if (/^\d{2}\/\d{2}\/\d{4}$/.test(trimmed)) {
        return "DD/MM/YYYY or MM/DD/YYYY";
    }

    if (/^\d{2}-\d{2}-\d{4}$/.test(trimmed)) {
        return "DD-MM-YYYY or MM-DD-YYYY";
    }

    return null;
};

const detectDateFormats = (rows) => {
    const issues = [];
    const columnFormats = new Map();

    // Identify date formats in each column
    rows.forEach((row, rowIndex) => {
        Object.entries(row).forEach(([column, value]) => {
            if (isMissingValue(value)) {
                return;
            }

            const format = detectDateFormat(value);

            if (!format) {
                return;
            }

            if (!columnFormats.has(column)) {
                columnFormats.set(column, []);
            }

            columnFormats.get(column).push({
                row: rowIndex + 1,
                value,
                format
            });
        });
    });

    // Find columns containing multiple date formats
    columnFormats.forEach((dates, column) => {
        const formats = new Set(dates.map(date => date.format));

        if (formats.size > 1) {
            dates.forEach(date => {
                issues.push({
                    row: date.row,
                    column,
                    value: date.value,
                    detectedFormat: date.format,
                    issueType: "date_format_inconsistency",
                    message: `Multiple date formats found in ${column}`
                });
            });
        }
    });

    return issues;
};

export default detectDateFormats;
