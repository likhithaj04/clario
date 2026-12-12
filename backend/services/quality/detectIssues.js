import detectMissingValue from "./detectMissingValue.js";
import detectTypeMismatch from "./detectTypeMismatch.js";
import detectDuplicate from "./detectDuplicate.js";
import detectFormattingIssues from "./detectFromattingIssues.js";

const detectIssues=(rows,profile)=>{
  const missingIssues = detectMissingValue(rows);

    const typeIssues = detectTypeMismatch(rows, profile);
    
    const duplicateIssues = detectDuplicate(rows);

    const formattingIssues=detectFormattingIssues(rows)


    const issues = [
        ...missingIssues,
        ...typeIssues,
        ...duplicateIssues,
        ...formattingIssues
    ];

    return {
        totalIssues: issues.length,
        issues
    };
}

export default detectIssues;