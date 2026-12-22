
import profileDataset from "./profileDataSet.js";
import detectIssues from "../quality/detectIssues.js";
import calculateCorrelation from "../statistics/calculateCorrelation.js";
import identifyTextColumns from "./identifyTextColumns.js";
// import observeTextColumn from "../LLM/semanticAnalysis.js";

const analyzeRows = async (
    rows,
    { includeSemanticAnalysis = true } = {}
) => {

    const profile = profileDataset(rows);

    const textColumns = identifyTextColumns(rows, profile);

    let textObservation = null;

    if (includeSemanticAnalysis && textColumns.length > 0) {

        const rowsWithIds = rows.map((row, index) => ({
            ...row,
            _rowId: `ROW_${index + 1}`
        }));

    //     textObservation = await observeTextColumn(
    //         textColumns,
    //         rowsWithIds
    //     );
     }

    const numericColumns = Object.entries(profile)
        .filter(([column, details]) => details.numericStats)
        .map(([column]) => column);

    console.log("Numeric columns:", numericColumns);

    const correlation = calculateCorrelation(
        rows,
        numericColumns
    );

    const issueResult = detectIssues(rows, profile);

    return {
        profile,
        textColumns,
        // textObservation,
        correlation,
        issues: issueResult.issues,
        totalIssues: issueResult.totalIssues
    };
};

export default analyzeRows;
