import detectMissingValue from "./detectMissingValue.js";
import detectTypeMismatch from "./detectTypeMismatch.js";

const detectIssues=(rows,profile)=>{
  const missingIssues = detectMissingValue(rows);

    const typeIssues = detectTypeMismatch(rows, profile);

    const issues = [
        ...missingIssues,
        ...typeIssues
    ];

    return {
        totalIssues: issues.length,
        issues
    };
}

export default detectIssues;