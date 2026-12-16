
import React from "react";
import ReactECharts from "echarts-for-react";

export default function BoxPlotChart({ boxPlot, column }) {

    if (!boxPlot) {
        return (
            <p className="text-gray-500">
                No box plot data available.
            </p>
        );
    }

    const {
        min,
        Q1,
        median,
        Q3,
        max,
        outliers
    } = boxPlot;

    if ([min, Q1, median, Q3, max].some(value =>
        !Number.isFinite(value)
    )) {
        return (
            <p className="text-gray-500">
                Box plot cannot be generated because there are
                no valid non-outlier values.
            </p>
        );
    }

    const option = {
        tooltip: {
            trigger: "item"
        },

        grid: {
            left: 60,
            right: 30,
            top: 40,
            bottom: 50
        },

        xAxis: {
            type: "category",
            data: [column],
            boundaryGap: true,
            name: column
        },

        yAxis: {
            type: "value",
            name: "Values",
            scale: true
        },

        series: [
            {
                name: "Box Plot",
                type: "boxplot",

                data: [[min, Q1, median, Q3, max]],

                itemStyle: {
                    color: "#C7D2FE",
                    borderColor: "#6366F1",
                    borderWidth: 2
                }
            },

            {
                name: "Outliers",
                type: "scatter",

                data: (outliers || []).map(value => [
                    0,
                    value
                ]),

                symbolSize: 10,

                itemStyle: {
                    color: "#EF4444"
                }
            }
        ]
    };

    return (
        <div className="bg-white rounded-xl border p-4">
            <h4 className="font-semibold mb-3">
                {column} Box Plot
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
