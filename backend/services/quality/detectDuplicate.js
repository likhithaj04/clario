
const detectDuplicate = (rows) => {
    const issues = [];
    const seenRows = new Map();

    rows.forEach((row, rowIndex) => {
        const rowKey = JSON.stringify(row);

        if (seenRows.has(rowKey)) {
            issues.push({
                row: rowIndex + 1,
                duplicateOf: seenRows.get(rowKey) + 1,
                issueType: "duplicate_row",
                message: `Duplicate row found. Same as row ${seenRows.get(rowKey) + 1}`
            });
        } else {
            seenRows.set(rowKey, rowIndex);
        }
    });

    return issues;
};

export default detectDuplicate;
