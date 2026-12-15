
export default function SpreadsheetStat({
    totalRows,
    totalColumns,
    totalIssues
}) {
    const stats = [
        {
            title: "Total Rows",
            value: totalRows,
            color: "bg-purple-100 text-purple-600",
            icon: "▦"
        },
        {
            title: "Total Columns",
            value: totalColumns,
            color: "bg-blue-100 text-blue-600",
            icon: "▤"
        },
        {
            title: "Issues Found",
            value: totalIssues,
            color: "bg-red-100 text-red-600",
            icon: "⚠"
        }
    ];

    return (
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
                                {stat.value.toLocaleString()}
                            </h2>
                        </div>

                        <div className={`p-3 rounded-xl ${stat.color}`}>
                            <span className="text-xl">{stat.icon}</span>
                        </div>

                    </div>
                </div>
            ))}

        </div>
    );
}
