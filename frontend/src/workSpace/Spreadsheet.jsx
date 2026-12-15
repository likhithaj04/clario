
import React from "react";
import { useDataSet } from "../context/DatasetContext";

export default function Spreadsheet() {
    const { parsedData, analysis } = useDataSet();

    // Handle CSV/JSON and XLSX structures
    const currentSheet = Array.isArray(parsedData)
        ? parsedData[0]
        : parsedData;

    const columns = currentSheet?.columns || [];
    const rows = currentSheet?.rows || [];

    // Get analysis for the current sheet
    const currentAnalysis = Array.isArray(analysis)
        ? analysis.find(
            sheet => sheet?.sheetName === currentSheet?.sheetName
        ) || analysis[0]
        : analysis;

    // Extract issues
    const issues = currentAnalysis?.issues || [];

    // Summary values
    const totalRows = rows.length;
    const totalColumns = columns.length;
    const totalIssues = Array.isArray(analysis)
        ? analysis.reduce(
            (total, sheet) => total + (sheet?.totalIssues || 0),
            0
        )
        : analysis?.totalIssues || 0;

    const stats = [
        {
            title: "Total Rows",
            value: totalRows.toLocaleString(),
            color: "bg-purple-100 text-purple-600",
        },
        {
            title: "Total Columns",
            value: totalColumns.toLocaleString(),
            color: "bg-blue-100 text-blue-600",
        },
        {
            title: "Issues Found",
            value: totalIssues.toLocaleString(),
            color: "bg-red-100 text-red-600",
        },
    ];

    // Find issues for a particular cell
    const getCellIssue = (rowIndex, column) => {
        return issues.filter(issue =>
            Number(issue.row) === rowIndex + 1 &&
            issue.column === column
        );
    };

    // Determine cell highlighting
    const getCellStyle = (cellIssues) => {
        if (!cellIssues.length) return "text-gray-700";

        const warningTypes = [
            "formatting_inconsistency",
            "date_format_inconsistency",
            "casing_inconsistency",
            "whitespace",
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

    // Empty state
    if (!parsedData) {
        return (
            <div className="min-h-screen bg-gray-50 p-6">
                <h1 className="text-2xl font-bold text-gray-800">
                    Spreadsheet
                </h1>
                <p className="text-gray-500 mt-2">
                    No dataset available. Please upload a dataset first.
                </p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 p-6">

            {/* Page Header */}
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-800">
                    Spreadsheet
                </h1>

                <p className="text-gray-500 mt-1">
                    Review your dataset and identify data quality issues.
                </p>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

                {stats.map((stat, index) => (
                    <div
                        key={index}
                        className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm"
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-500">
                                    {stat.title}
                                </p>

                                <h2 className="text-3xl font-bold text-gray-800 mt-2">
                                    {stat.value}
                                </h2>
                            </div>

                            <div className={`p-3 rounded-xl ${stat.color}`}>
                                {index === 0 && <span className="text-xl">▦</span>}
                                {index === 1 && <span className="text-xl">▤</span>}
                                {index === 2 && <span className="text-xl">⚠</span>}
                            </div>
                        </div>
                    </div>
                ))}

            </div>

            {/* Spreadsheet Container */}
            <div className="mt-6 bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">

                {/* Table Header */}
                <div className="px-5 py-4 border-b border-gray-200 flex items-center justify-between">
                    <div>
                        <h2 className="text-lg font-semibold text-gray-800">
                            Dataset Preview
                        </h2>

                        <p className="text-sm text-gray-500 mt-1">
                            {currentSheet?.sheetName || "Uploaded Dataset"}
                        </p>
                    </div>

                    <span className="text-sm text-gray-500">
                        {totalRows} rows × {totalColumns} columns
                    </span>
                </div>

                {/* Issue Legend */}
                <div className="flex items-center gap-5 px-5 py-3 bg-gray-50 border-b border-gray-200">

                    <div className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded-sm bg-red-400"></span>
                        <span className="text-xs text-gray-600">Errors</span>
                    </div>

                    <div className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded-sm bg-yellow-300"></span>
                        <span className="text-xs text-gray-600">Warnings</span>
                    </div>

                </div>

                {/* Table */}
                <div className="overflow-x-auto max-h-[650px] overflow-y-auto">

                    <table className="min-w-full text-sm text-left border-collapse">

                        {/* Column Headers */}
                        <thead className="bg-gray-50 sticky top-0 z-10">
                            <tr>
                                <th className="px-4 py-3 border-b border-r border-gray-200 text-gray-500 font-medium w-14">
                                    #
                                </th>

                                {columns.map((column, index) => (
                                    <th
                                        key={index}
                                        className="px-5 py-3 border-b border-r border-gray-200 font-semibold text-gray-700 whitespace-nowrap"
                                    >
                                        {column}
                                    </th>
                                ))}
                            </tr>
                        </thead>

                        {/* Table Body */}
                        <tbody>
                            {rows.slice(0, 100).map((row, rowIndex) => (

                                <tr
                                    key={rowIndex}
                                    className="hover:bg-purple-50/50 transition-colors"
                                >

                                    {/* Row Number */}
                                    <td className="px-4 py-3 border-b border-r border-gray-200 text-gray-400 bg-gray-50">
                                        {rowIndex + 1}
                                    </td>

                                    {/* Data Cells */}
                                    {columns.map((column, colIndex) => {

                                        const cellIssues = getCellIssue(
                                            rowIndex,
                                            column
                                        );

                                        const hasIssue = cellIssues.length > 0;

                                        return (
                                            <td
                                                key={colIndex}
                                                title={
                                                    hasIssue
                                                        ? cellIssues.map(
                                                            issue => issue.message
                                                        ).join("\n")
                                                        : ""
                                                }
                                                className={`px-5 py-3 border-b border-r border-gray-200 whitespace-nowrap ${getCellStyle(cellIssues)}`}
                                            >

                                                {row?.[column] ?? ""}

                                                {hasIssue && (
                                                    <span className="ml-2 text-xs">
                                                        ⚠
                                                    </span>
                                                )}

                                            </td>
                                        );
                                    })}

                                </tr>
                            ))}

                            {rows.length === 0 && (
                                <tr>
                                    <td
                                        colSpan={columns.length + 1}
                                        className="text-center py-10 text-gray-400"
                                    >
                                        No rows available.
                                    </td>
                                </tr>
                            )}

                        </tbody>

                    </table>

                </div>

                {/* Footer */}
                <div className="px-5 py-3 border-t border-gray-200 bg-gray-50 flex justify-between items-center">

                    <p className="text-sm text-gray-500">
                        Showing {Math.min(totalRows, 100)} of {totalRows} rows
                    </p>

                    <p className="text-xs text-gray-400">
                        Scroll horizontally to view all columns
                    </p>

                </div>

            </div>

            {/* Debugging - remove after testing */}
            {/* 
            <pre>{JSON.stringify(issues, null, 2)}</pre>
            */}

        </div>
    );
}
