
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

    rows.forEach((row, rowIndex) => {
        Object.entries(row).forEach(([column, value]) => {
            if (isMissingValue(value)) return;

            const format = detectDateFormat(value);

            if (!format) return;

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

    columnFormats.forEach((dates, column) => {
        const formatCounts = new Map();

        dates.forEach(date => {
            formatCounts.set(
                date.format,
                (formatCounts.get(date.format) || 0) + 1
            );
        });

        const maxCount = Math.max(...formatCounts.values());

        const dominantFormats = [...formatCounts.entries()]
            .filter(([, count]) => count === maxCount)
            .map(([format]) => format);

        const hasClearDominantFormat = dominantFormats.length === 1;

        const dominantFormat = hasClearDominantFormat
            ? dominantFormats[0]
            : null;

        dates.forEach(date => {
            const shouldFlag = hasClearDominantFormat
                ? date.format !== dominantFormat
                : true;

            if (!shouldFlag) return;

            issues.push({
                row: date.row,
                column,
                value: date.value,
                detectedFormat: date.format,
                dominantFormat,
                issueType: "date_format_inconsistency",
                message: hasClearDominantFormat
                    ? `Expected ${dominantFormat}, but found ${date.format}`
                    : `Multiple date formats found in ${column}; no dominant format`
            });
        });
    });

    return issues;
};

export default detectDateFormats;
