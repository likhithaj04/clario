
import SpreadsheetCell from "./SpreadsheetCell";

export default function SpreadsheetTable({
    columns,
    rows,
    issues,
    totalRows,
    totalColumns
}) {
    return (
        <div className="mt-6 bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">

            {/* Table Header */}
            <div className="px-5 py-4 border-b border-gray-200 flex items-center justify-between">
                <div>
                    <h2 className="text-lg font-semibold text-gray-800">
                        Dataset Preview
                    </h2>

                    <p className="text-sm text-gray-500 mt-1">
                        Uploaded Dataset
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

                    <tbody>

                        {rows.slice(0, 100).map((row, rowIndex) => (
                            <tr
                                key={rowIndex}
                                className="hover:bg-purple-50/50 transition-colors"
                            >

                                <td className="px-4 py-3 border-b border-r border-gray-200 text-gray-400 bg-gray-50">
                                    {rowIndex + 1}
                                </td>

                                {columns.map((column, colIndex) => (
                                    <SpreadsheetCell
                                        key={colIndex}
                                        value={row?.[column]}
                                        rowIndex={rowIndex}
                                        column={column}
                                        issues={issues}
                                    />
                                ))}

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
    );
}
