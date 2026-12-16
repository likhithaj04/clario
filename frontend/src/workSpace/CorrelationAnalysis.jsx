
import React from "react";
import { useDataSet } from "../context/DatasetContext";
import CorrelationHeatmap from "./statistics/CorrelationHeatmap";

export default function CorrelationAnalysis() {

    const { analysis } = useDataSet();

    // Handle CSV/JSON and XLSX structures
    const currentAnalysis = Array.isArray(analysis)
        ? analysis[0]
        : analysis;

    const correlation = currentAnalysis?.correlation;

    if (!correlation || correlation.columns.length < 2) {
        return (
            <div className="bg-white rounded-xl p-6 shadow-sm">
                <h2 className="text-lg font-semibold">
                    Correlation Analysis
                </h2>
                <p className="text-gray-500 mt-2">
                    At least two numerical columns are required
                    for correlation analysis.
                </p>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-xl p-6 shadow-sm space-y-5">

            <div>
                <h2 className="text-xl font-semibold">
                    Correlation Analysis
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                    Explore relationships between numerical columns.
                </p>
            </div>

            <CorrelationHeatmap correlation={correlation} />

        </div>
    );
}
