
const transformExtractedData = (extractedData) => {
    if (
        !extractedData ||
        !Array.isArray(extractedData.columns) ||
        !Array.isArray(extractedData.rows)
    ) {
        throw new Error("Invalid extracted document data");
    }

    const columns = extractedData.columns.map(column => column.name);

    const rows = extractedData.rows.map(record => {
        const row = {};

        for (const column of extractedData.columns) {
            row[column.name] = record.values?.[column.name] ?? null;
        }

        return row;
    });

    // Keep extraction metadata separately
    const provenance = extractedData.rows.map(record => ({
        recordId: record.recordId,
        sourceSegmentIds: record.sourceSegmentIds || []
    }));

    return {
        documentType: extractedData.documentType,
        columns,
        rows,
        provenance,
        issues: extractedData.issues || []
    };
};

export default transformExtractedData;
