import detectMissingValue from "./detectMissingValue.js";
import detectTypeMismatch from "./detectTypeMismatch.js";
import detectDuplicate from "./detectDuplicate.js";
import detectFormattingIssues from "./detectFromattingIssues.js";
import detectCasingIssues from "./casingInconsistancy.js";
import detectDateFormats from "./detectDateFormatting.js";
import detectOutliers from "./detectOutliers.js";

const detectIssues=(rows,profile)=>{
  const missingIssues = detectMissingValue(rows);

    const typeIssues = detectTypeMismatch(rows, profile);
    
    const duplicateIssues = detectDuplicate(rows);

    const formattingIssues=detectFormattingIssues(rows)

    const dateIssues = detectDateFormats(rows);

const casingIssues = detectCasingIssues(rows);

const outlierIssues = detectOutliers(rows, profile);

    const issues = [
        ...missingIssues,
        ...typeIssues,
        ...duplicateIssues,
        ...formattingIssues,
        ...casingIssues,
        ...dateIssues,
        ...outlierIssues
    ];

    return {
        totalIssues: issues.length,
        issues
    };
}

export default detectIssues;