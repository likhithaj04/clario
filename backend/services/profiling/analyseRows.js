
import profileDataset from "./profileDataSet.js";
import detectIssues from "../quality/detectIssues.js";
import calculateCorrelation from "../statistics/calculateCorrelation.js";
import identifyTextColumns from "./identifyTextColumns.js";
import observeTextColumn from "../LLM/semanticAnalysis.js";

const analyzeRows = async (rows) => {

    // 1. Generate profile
    const profile = profileDataset(rows);

    // 2. Identify sentence-based columns
    const textColumns = identifyTextColumns(rows, profile);

    // 3. Semantic analysis
    let textObservation = null;

    if (textColumns.length > 0) {

        const rowsWithIds = rows.map((row, index) => ({
            ...row,
            _rowId: `ROW_${index + 1}`
        }));

        textObservation = await observeTextColumn(
            textColumns,
            rowsWithIds
        );
    }

    // 4. Identify numerical columns
    const numericColumns = Object.entries(profile)
        .filter(([column, details]) => details.numericStats)
        .map(([column]) => column);

    // 5. Calculate correlation
    const correlation = calculateCorrelation(
        rows,
        numericColumns
    );

    // 6. Detect issues
    const issueResult = detectIssues(rows, profile);

    return {
        profile,
        textColumns,
        textObservation,
        correlation,
        issues: issueResult.issues,
        totalIssues: issueResult.totalIssues
    };
};

export default analyzeRows;
