
import React from "react";
import { useDataSet } from "../context/DatasetContext";
import HistogramChart from './statistics/HistogramChart'
import BoxPlotChart from "./statistics/BoxPlotChart";

export default function Statistics() {

    const { analysis } = useDataSet();

    const currentAnalysis = Array.isArray(analysis)
        ? analysis[0]
        : analysis;

    const profile = currentAnalysis?.profile || {};

    const numericColumns = Object.entries(profile).filter(
        ([, details]) => details.numericStats
    );

    
    return (
        <div className="bg-white rounded-xl p-6">

            <h2 className="text-2xl font-semibold mb-6">
                Statistical Analysis
            </h2>

            {numericColumns.length === 0 ? (
                <p className="text-gray-500">
                    No numerical columns found.
                </p>
            ) : (

                numericColumns.map(([column, details]) => {

                    const stats = details.numericStats;

                    return (
                        <div
                            key={column}
                            className="border rounded-xl p-5 mb-5">
                            <h3 className="text-lg font-semibold mb-4">
                                {column}
                            </h3>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                {[
                                    ["Count", stats.count],
                                    ["Mean", stats.mean],
                                    ["Median", stats.median],
                                    ["Minimum", stats.min],
                                    ["Maximum", stats.max],
                                    ["Q1", stats.Q1],
                                    ["Q3", stats.Q3],
                                    ["Standard Deviation", stats.standardDeviation]
                                ].map(([label, value]) => (

                                    <div
                                        key={label}
                                        className="bg-gray-50 p-4 rounded-lg"
                                    >
                                        <p className="text-sm text-gray-500">
                                            {label}
                                        </p>

                                        <p className="text-lg font-semibold">
                                            {value ?? "—"}
                                        </p>
                                    </div>

                                ))}

                            </div>
                            <HistogramChart
                                histogram={stats.histogram}
                                column={column} />

                            <BoxPlotChart
                                boxPlot={stats.boxPlot}
                                column={column}
                            />

                            

                        </div>


                    );


                })

            )}


        </div>
    );
}
