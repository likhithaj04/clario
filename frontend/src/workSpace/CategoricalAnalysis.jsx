
import { useDataSet } from "../context/DatasetContext";
import CategoricalStats from "./statistics/CategoricalStats";

export default function CategoricalAnalysis() {

    const { analysis } = useDataSet();

    const currentAnalysis = Array.isArray(analysis)? analysis[0]: analysis;

    const profile = currentAnalysis?.profile || {};

    const categoricalColumns = Object.entries(profile).filter(
        ([, details]) => details.categoricalStats
    );

    return (
        <div className="space-y-6">

            <h2 className="text-2xl font-semibold">
                Categorical Analysis
            </h2>

            {categoricalColumns.length === 0 ? (
                <p className="text-gray-500">
                    No categorical columns found.
                </p>
            ) : (
                categoricalColumns.map(([column, details]) => (
                    <CategoricalStats
                        key={column}
                        column={column}
                        stats={details.categoricalStats}
                    />
                ))
            )}

        </div>
    );
}
