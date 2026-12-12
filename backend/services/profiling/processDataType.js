import profileDataset from "./profileDataSet.js";
import detectIssues from "../quality/detectIssues.js";

const processDataset = async (result) => {

    let analysis;

    if (result.metadata.format === "xlsx") {
        analysis = result.sheets.map(sheet => {

            const profile = profileDataset(sheet.rows)

            const issueResult = detectIssues(sheet.rows, profile);
            return {
                sheetName: sheet.sheetName,
                profile,
                issues: issueResult.issues,
                totalIssues: issueResult.totalIssues
            };
        });
    } else {
        const rows = result.rows;

        // 1. Generate profile
        const profile = profileDataset(rows);

        // 2. Detect issues
        const issueResult = detectIssues(rows, profile);

        // 3. Return analysis
        analysis = {
            profile,
            issues: issueResult.issues,
            totalIssues: issueResult.totalIssues
        };
    }

    return {
        analysis
    };
};


export default processDataset;  