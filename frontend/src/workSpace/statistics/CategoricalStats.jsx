
import React from "react";
import BarChart from "./BarChart";

export default function CategoricalStats({
    column,
    stats
}) {

    if (!stats) return null;

    return (
        <div className="bg-white border rounded-xl p-5 mb-6">

            <h3 className="text-lg font-semibold mb-5">
                {column}
            </h3>

\            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">

                <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-500">
                        Valid Count
                    </p>
                    <p className="text-xl font-semibold">
                        {stats.count}
                    </p>
                </div>

                <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-500">
                        Unique Categories
                    </p>
                    <p className="text-xl font-semibold">
                        {stats.uniqueCount}
                    </p>
                </div>

                <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-500">
                        Most Frequent
                    </p>
                    <p className="text-xl font-semibold truncate"
                       title={stats.mostFrequent ?? ""}>
                        {stats.mostFrequent ?? "—"}
                    </p>
                </div>

            </div>

            <BarChart
                frequencies={stats.frequencies}
                column={column}
            />

            {/* Frequency table */}
            <div className="mt-6">

                <h4 className="font-semibold mb-3">
                    Category Frequencies
                </h4>

                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">

                        <thead className="bg-gray-50">
                            <tr>
                                <th className="p-3">Category</th>
                                <th className="p-3">Count</th>
                                <th className="p-3">Percentage</th>
                            </tr>
                        </thead>

                        <tbody>
                            {stats.frequencies.map((item, index) => (
                                <tr
                                    key={`${item.value}-${index}`}
                                    className="border-b"
                                >
                                    <td className="p-3">
                                        {item.value}
                                    </td>

                                    <td className="p-3">
                                        {item.count}
                                    </td>

                                    <td className="p-3">
                                        {item.percentage}%
                                    </td>
                                </tr>
                            ))}
                        </tbody>

                    </table>
                </div>

            </div>

        </div>
    );
}
