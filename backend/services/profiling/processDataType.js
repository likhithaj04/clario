import profileDataset from "./profileDataSet.js";
import detectIssues from "../quality/detectIssues.js";
import calculateCorrelation from "../statistics/calculateCorrelation.js";
import identifyTextColumns from "./identifyTextColumns.js";
import observeTextColumn from "../LLM/semanticAnalysis.js";

const processDataset = async (result) => {

    let analysis;

    if (result.metadata.format === "xlsx") {

        analysis = result.sheets.map(sheet => {

            const profile = profileDataset(sheet.rows);
            const textColumns = identifyTextColumns(sheet.rows, profile);
if (textColumns.length > 0) {

    const rowsWithIds = rows.map((row, index) => ({
        ...row,
        _rowId: `ROW_${index + 1}`
    }));

    // const textObservation = await observeTextColumn(
    //     textColumns,
    //     rowsWithIds
    // );
}

            
            // Get numerical columns
            const numericColumns = Object.entries(profile)
                .filter(([column, details]) => details.numericStats)
                .map(([column]) => column);

            // Calculate correlation for this sheet
            const correlation = calculateCorrelation(
                sheet.rows,
                numericColumns
            );

            const issueResult = detectIssues(sheet.rows, profile);

            return {
                sheetName: sheet.sheetName,
                profile,
                textColumns,
                correlation,
                issues: issueResult.issues,
                totalIssues: issueResult.totalIssues
            };
        });

    } else {

        const rows = result.rows;

        // 1. Generate profile
        const profile = profileDataset(rows);

        const textColumns = identifyTextColumns(rows, profile);

        // 2. Get numerical columns
        const numericColumns = Object.entries(profile)
            .filter(([column, details]) => details.numericStats)
            .map(([column]) => column);

        // 3. Calculate correlation
        const correlation = calculateCorrelation(
            rows,
            numericColumns
        );

        // 4. Detect issues
        const issueResult = detectIssues(rows, profile);

        // 5. Return analysis
        analysis = {
            profile,
            textColumns,
            correlation,
            issues: issueResult.issues,
            totalIssues: issueResult.totalIssues,
            textColumns,

        };
    }

    return {
        analysis
    };
};

export default processDataset;