import ReactECharts from "echarts-for-react";

export default function HistogramChart({ histogram, column }) {

    if (!histogram || histogram.length === 0) {
        return <p className="text-gray-500">No histogram data available.</p>;
    }

    const option = {
        tooltip: {
            trigger: "axis"
        },

        xAxis: {
            type: "category",
            name: column,
            data: histogram.map(bin => bin.label)
        },

        yAxis: {
            type: "value",
            name: "Frequency"
        },

        series: [
            {
                name: "Frequency",
                type: "bar",
                data: histogram.map(bin => bin.count),
                itemStyle: {
                    color: "#818CF8"
                },
                barMaxWidth: 45
            }
        ],

        grid: {
            left: 45,
            right: 20,
            bottom: 65,
            top: 35
        }
    };

    return (
        <div className="bg-white rounded-xl border p-4">
            <h4 className="font-semibold mb-3">
                {column} Distribution
            </h4>

            <ReactECharts
                option={option}
                style={{ height: "320px", width: "100%" }}
                notMerge={true}
            />
        </div>
    );
}
