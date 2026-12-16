import ReactECharts from "echarts-for-react";

export default function BarChart({ frequencies, column }) {

    if (!frequencies || frequencies.length === 0) {
        return (
            <p className="text-gray-500">
                No category data available.
            </p>
        );
    }

    const option = {
        tooltip: {
            trigger: "axis",
            axisPointer: {
                type: "shadow"
            },
            formatter: (params) => {
                const item = frequencies[params[0].dataIndex];

                return `
                    ${item.value}<br/>
                    Count: ${item.count}<br/>
                    Percentage: ${item.percentage}%
                `;
            }
        },

        grid: {
            left: 60,
            right: 30,
            bottom: 80,
            top: 40,
            containLabel: true
        },

        xAxis: {
            type: "category",
            name: column,
            data: frequencies.map(item => item.value),
            axisLabel: {
                interval: 0,
                rotate: frequencies.length > 6 ? 35 : 0
            }
        },

        yAxis: {
            type: "value",
            name: "Frequency",
            minInterval: 1
        },

        series: [
            {
                name: "Frequency",
                type: "bar",
                data: frequencies.map(item => item.count),
                barMaxWidth: 45,
                itemStyle: {
                    color: "#818CF8",
                    borderRadius: [5, 5, 0, 0]
                }
            }
        ]
    };

    return (
        <div className="bg-white border rounded-xl p-4">
            <h4 className="font-semibold mb-3">
                {column} Distribution
            </h4>

            <ReactECharts
                option={option}
                style={{
                    height: "350px",
                    width: "100%"
                }}
                notMerge={true}
            />
        </div>
    );
}
