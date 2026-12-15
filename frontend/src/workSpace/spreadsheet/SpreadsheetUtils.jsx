
export const getCurrentSheet = (parsedData) => {
    return Array.isArray(parsedData)
        ? parsedData[0]
        : parsedData;
};

export const getCurrentAnalysis = (analysis, currentSheet) => {
    if (Array.isArray(analysis)) {
        return analysis.find(
            sheet => sheet?.sheetName === currentSheet?.sheetName
        ) || analysis[0];
    }

    return analysis;
};

export const getTotalIssues = (analysis) => {
    return Array.isArray(analysis)
        ? analysis.reduce(
            (total, sheet) => total + (sheet?.totalIssues || 0),
            0
        )
        : analysis?.totalIssues || 0;
};

export const getCellIssues = (issues, rowIndex, column) => {
    return issues.filter(issue =>
        Number(issue.row) === rowIndex + 1 &&
        issue.column === column
    );
};

export const getCellStyle = (cellIssues) => {
    if (!cellIssues.length) {
        return "text-gray-700";
    }

    const warningTypes = [
        "formatting_inconsistency",
        "date_format_inconsistency",
        "casing_inconsistency",
        "whitespace"
    ];

    const isWarning = cellIssues.every(issue =>
        warningTypes.some(type =>
            issue.issueType?.toLowerCase().includes(type)
        )
    );

    return isWarning
        ? "bg-yellow-100 text-yellow-900 border-yellow-300"
        : "bg-red-100 text-red-800 border-red-300";
};
