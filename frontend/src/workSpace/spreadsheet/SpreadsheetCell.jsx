
import {
    getCellIssues,
    getCellStyle
} from "./SpreadsheetUtils";

export default function SpreadsheetCell({
    value,
    rowIndex,
    column,
    issues
}) {
    const cellIssues = getCellIssues(
        issues,
        rowIndex,
        column
    );

    const hasIssue = cellIssues.length > 0;

    return (
        <td className="px-5 py-3 border-b border-r border-gray-200 whitespace-nowrap">

            <div className="relative group inline-block">

                {/* Cell value */}
                <div
                    className={`
                        px-2 py-1 rounded-md border
                        ${hasIssue
                            ? getCellStyle(cellIssues)
                            : "border-transparent text-gray-700"
                        }
                    `}
                >
                    {value ?? ""}

                    {hasIssue && (
                        <span className="ml-2 text-xs">⚠</span>
                    )}
                </div>

                {/* Hover Tooltip */}
                {hasIssue && (
                    <div className="
                        absolute
                        bottom-full
                        left-1/2
                        -translate-x-1/2
                        mb-2
                        hidden
                        group-hover:block
                        z-50
                        w-64
                        whitespace-normal
                        bg-gray-900
                        text-white
                        rounded-lg
                        p-3
                        shadow-xl
                    ">

                        {cellIssues.map((issue, index) => (
                            <div
                                key={index}
                                className="mb-2 last:mb-0"
                            >
                                <p className="text-xs font-semibold capitalize text-yellow-300">
                                    {issue.issueType?.replaceAll("_", " ")}
                                </p>

                                <p className="text-xs text-gray-200 mt-1">
                                    {issue.message}
                                </p>

                                {issue.suggestedValue !== undefined && (
                                    <p className="text-xs text-green-300 mt-1">
                                        Suggested: {String(issue.suggestedValue)}
                                    </p>
                                )}
                            </div>
                        ))}

                    </div>
                )}

            </div>

        </td>
    );
}
