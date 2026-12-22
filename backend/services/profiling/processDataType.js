
// import profileDataset from "./profileDataSet.js";
// import detectIssues from "../quality/detectIssues.js";
// import calculateCorrelation from "../statistics/calculateCorrelation.js";
// import identifyTextColumns from "./identifyTextColumns.js";
// import observeTextColumn from "../LLM/semanticAnalysis.js";

// const processDataset = async (result) => {

//     let analysis;

//     if (result.metadata.format === "xlsx") {

//         analysis = await Promise.all(
//             result.sheets.map(async (sheet) => {

//                 const rows = sheet.rows;

//                 // 1. Generate profile
//                 const profile = profileDataset(rows);

//                 // 2. Identify sentence-based columns
//                 const textColumns = identifyTextColumns(rows, profile);

//                 // 3. Semantic analysis
//                 let textObservation = null;

//                 if (textColumns.length > 0) {

//                     const rowsWithIds = rows.map((row, index) => ({
//                         ...row,
//                         _rowId: `ROW_${index + 1}`
//                     }));

//                     textObservation = await observeTextColumn(
//                         textColumns,
//                         rowsWithIds
//                     );
//                 }

//                 // 4. Get numerical columns
//                 const numericColumns = Object.entries(profile)
//                     .filter(([column, details]) => details.numericStats)
//                     .map(([column]) => column);

//                 // 5. Calculate correlation
//                 const correlation = calculateCorrelation(
//                     rows,
//                     numericColumns
//                 );

//                 // 6. Detect issues
//                 const issueResult = detectIssues(rows, profile);

//                 return {
//                     sheetName: sheet.sheetName,
//                     profile,
//                     textColumns,
//                     textObservation,
//                     correlation,
//                     issues: issueResult.issues,
//                     totalIssues: issueResult.totalIssues
//                 };
//             })
//         );

//     } else {

//         const rows = result.rows;

//         // 1. Generate profile
//         const profile = profileDataset(rows);

//         // 2. Identify sentence-based columns
//         const textColumns = identifyTextColumns(rows, profile);

//         // 3. Semantic analysis
//         let textObservation = null;

//         if (textColumns.length > 0) {

//             const rowsWithIds = rows.map((row, index) => ({
//                 ...row,
//                 _rowId: `ROW_${index + 1}`
//             }));

//             textObservation = await observeTextColumn(
//                 textColumns,
//                 rowsWithIds
//             );
//         }

//         // 4. Get numerical columns
//         const numericColumns = Object.entries(profile)
//             .filter(([column, details]) => details.numericStats)
//             .map(([column]) => column);

//         // 5. Calculate correlation
//         const correlation = calculateCorrelation(
//             rows,
//             numericColumns
//         );

//         // 6. Detect issues
//         const issueResult = detectIssues(rows, profile);

//         analysis = {
//             profile,
//             textColumns,
//             textObservation,
//             correlation,
//             issues: issueResult.issues,
//             totalIssues: issueResult.totalIssues
//         };
//     }

//     return {
//         analysis
//     };
// };

// export default processDataset;



import analyzeRows from "./analyseRows.js";

const processDataset = async (result) => {
    let analysis;

    if (result.metadata.format === "xlsx") {
        analysis = await Promise.all(
            result.sheets.map(async (sheet) => {
                const sheetAnalysis = await analyzeRows(sheet.rows);

                return {
                    sheetName: sheet.sheetName,
                    ...sheetAnalysis
                };
            })
        );
    } else {
        analysis = await analyzeRows(result.rows);
    }

    return { analysis };
};

export default processDataset;
