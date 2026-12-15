import React from 'react'
import { useDataSet } from '../context/DatasetContext'

export default function Spreadsheet() {
  const {parsedData,analysis}=useDataSet();4
  const totalRows=parsedData?.rows?.length || 0;
  const totalColumns=parsedData?.column?.length || 0;
  const totalIssues=parsedData?.totalIssues ||0
// const parsedData=0
//     const totalRows= 0;
//   const totalColumns=0;
//   const totalIssues=0

   const stats = [
        {
            title: "Total Rows",
            value: totalRows.toLocaleString(),
            // icon: Database,
            color: "bg-purple-100 text-purple-600",
        },
        {
            title: "Total Columns",
            value: totalColumns,
            // icon: Columns3,
            color: "bg-blue-100 text-blue-600",
        },
        {
            title: "Issues Found",
            value: totalIssues.toLocaleString(),
            // icon: AlertTriangle,
            color: "bg-red-100 text-red-600",
        },
    ];
  
  return (
    <div>
      <div>
              <h1>Spreadhsheet here</h1>
        <p>Review your dataset and identify data quality issues.</p>
      </div>

    <div className='grid grid-cols-1 md:grid-cols-3 gap-5'>
      {stats.map((stat,index)=>{
        return(
        <div key={index}>
          <h1>{stat.title}</h1>
          <p>{stat.value}</p>
        </div>
        )
      })}
    
    </div>

    {/* Spreadsheet Table */}
<div className="mt-6 bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">

    {/* Table Header */}
    <div className="px-5 py-4 border-b border-gray-200 flex items-center justify-between">
        <div>
            <h2 className="text-lg font-semibold text-gray-800">
                Dataset Preview
            </h2>
            <p className="text-sm text-gray-500 mt-1">
                Review your uploaded data and highlighted issues
            </p>
        </div>

        <span className="text-sm text-gray-500">
            {totalRows} rows × {totalColumns} columns
        </span>
    </div>

    {/* Table */}
    <div className="overflow-x-auto">
        <table className="min-w-full text-sm text-left border-collapse">

            {/* Column Headers */}
            <thead className="bg-gray-50 sticky top-0">
                <tr>
                    <th className="px-4 py-3 border-b border-r text-gray-500 font-medium w-14">
                        #
                    </th>

                    {parsedData?.columns?.map((column, index) => (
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
                {parsedData?.rows?.slice(0, 100).map((row, rowIndex) => (
                    <tr
                        key={rowIndex}
                        className="hover:bg-purple-50/50 transition-colors"
                    >
                        <td className="px-4 py-3 border-b border-r border-gray-200 text-gray-400 bg-gray-50">
                            {rowIndex + 1}
                        </td>

                        {parsedData.columns.map((column, colIndex) => (
                            <td
                                key={colIndex}
                                className="px-5 py-3 border-b border-r border-gray-200 text-gray-700 whitespace-nowrap"
                            >
                                {row[column] ?? ""}
                            </td>
                        ))}
                    </tr>
                ))}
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
    
    </div>
  )
}
