
import { useDataSet } from "../context/DatasetContext";

import SpreadsheetStats from "./spreadsheet/SpreadsheetStat";
import SpreadsheetTable from "./spreadsheet/SpreadsheetTable";

import {getCurrentSheet,getCurrentAnalysis,getTotalIssues} from "./spreadsheet/SpreadsheetUtils";

export default function Spreadsheet() {
    const { parsedData, analysis } = useDataSet();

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

    const currentSheet = getCurrentSheet(parsedData);

    const columns = currentSheet?.columns || [];
    const rows = currentSheet?.rows || [];

    const currentAnalysis = getCurrentAnalysis(
        analysis,
        currentSheet
    );

    const issues = currentAnalysis?.issues || [];

    const totalRows = rows.length;
    const totalColumns = columns.length;

    const totalIssues = getTotalIssues(analysis);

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
            <SpreadsheetStats
                totalRows={totalRows}
                totalColumns={totalColumns}
                totalIssues={totalIssues}
            />

            {/* Spreadsheet Table */}
            <SpreadsheetTable
                columns={columns}
                rows={rows}
                issues={issues}
                totalRows={totalRows}
                totalColumns={totalColumns}
            />

        </div>
    );
}
