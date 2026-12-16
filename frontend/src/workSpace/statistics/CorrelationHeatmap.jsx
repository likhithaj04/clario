import ReactECharts from "echarts-for-react";

export default function CorrelationHeatmap({ correlation }) {

    const { columns, matrix, pairCounts } = correlation;

    // Convert correlation matrix into ECharts heatmap data
    const heatmapData = [];

    matrix.forEach((row, rowIndex) => {
        row.forEach((value, columnIndex) => {

            heatmapData.push([
                columnIndex,
                rowIndex,
                value,
                pairCounts[rowIndex][columnIndex]
            ]);

        });
    });

    const option = {
        tooltip: {
            position: "top",
            formatter: (params) => {

                const [x, y, value, count] = params.value;

                return `
                    <strong>${columns[y]} × ${columns[x]}</strong><br/>
                    Correlation: ${
                        value === null ? "Not available" : value
                    }<br/>
                    Valid pairs: ${count}
                `;
            }
        },

        grid: {
            height: "65%",
            top: "10%",
            left: "18%",
            right: "10%"
        },

        xAxis: {
            type: "category",
            data: columns,
            splitArea: {
                show: true
            },
            axisLabel: {
                interval: 0,
                rotate: 0
            }
        },

        yAxis: {
            type: "category",
            data: columns,
            splitArea: {
                show: true
            }
        },

        visualMap: {
            min: -1,
            max: 1,
            calculable: true,
            orient: "horizontal",
            left: "center",
            bottom: "0%",
            inRange: {
                color: ["#ef4444", "#f9fafb", "#2563eb"]
            }
        },

        series: [
            {
                name: "Correlation",
                type: "heatmap",
                data: heatmapData,
                label: {
                    show: true,
                    formatter: (params) => {
                        const value = params.value[2];

                        return value === null ? "N/A" : value.toFixed(3);
                    }
                },
                emphasis: {
                    itemStyle: {
                        shadowBlur: 10,
                        shadowColor: "rgba(0, 0, 0, 0.4)"
                    }
                }
            }
        ]
    };

    return (
        <div className="w-full">
            <ReactECharts
                option={option}
                style={{ height: "420px", width: "100%" }}
                notMerge={true}
                lazyUpdate={true}
            />
        </div>
    );
}
