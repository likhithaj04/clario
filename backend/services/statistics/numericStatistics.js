
import * as ss from "simple-statistics";
import isMissingValue from "../quality/isMissingValue.js";
import { createBoxPlot, createHistogram } from "../statistics/graphAndChart.js";

const calculateStats = (values) => {

    const numbers = values
        .filter(value => !isMissingValue(value))
        .map(Number)
        .filter(Number.isFinite)
        .sort((a, b) => a - b);

    if (numbers.length === 0) {
        return {
            count: 0,
            min: null,
            max: null,
            mean: null,
            median: null,
            Q1: null,
            Q3: null,
            IQR: null,
            variance: null,
            standardDeviation: null,
            skewness: null,
            kurtosis: null,
            mode: null,
            modeFrequency: 0,
            percentiles: null,
            coefficientOfVariation: null,
            outlierCount: 0,
            histogram: [],
            boxPlot: null
        };
    }

    // Basic statistics
    const count = numbers.length;
    const mean = ss.mean(numbers);
    const median = ss.median(numbers);
    const Q1 = ss.quantile(numbers, 0.25);
    const Q3 = ss.quantile(numbers, 0.75);
    const IQR = ss.interquartileRange(numbers);
    const standardDeviation = ss.standardDeviation(numbers);

    // Mode and frequency
    const frequencyMap = new Map();

    numbers.forEach(value => {
        frequencyMap.set(
            value,
            (frequencyMap.get(value) || 0) + 1
        );
    });

    const maxFrequency = Math.max(...frequencyMap.values());

    const modes = [...frequencyMap.entries()]
        .filter(([value, frequency]) => frequency === maxFrequency)
        .map(([value]) => value);

    // Percentiles
    const percentiles = {
        P5: ss.quantile(numbers, 0.05),
        P25: Q1,
        P50: median,
        P75: Q3,
        P95: ss.quantile(numbers, 0.95)
    };

    // Coefficient of Variation
    const coefficientOfVariation = mean !== 0
        ? Number((standardDeviation / Math.abs(mean) * 100).toFixed(2))
        : null;

    // Skewness and Kurtosis
    const skewness = count >= 3
        ? ss.sampleSkewness(numbers)
        : null;

    const kurtosis = count >= 4
        ? ss.sampleKurtosis(numbers)
        : null;

    // Outlier calculation using IQR fences
    const lowerFence = Q1 - (1.5 * IQR);
    const upperFence = Q3 + (1.5 * IQR);

    const outlierCount = numbers.filter(
        value => value < lowerFence || value > upperFence
    ).length;

    // Existing histogram
    const histogram = createHistogram(numbers);

    // Existing box plot
    const boxPlot = createBoxPlot(
        numbers,
        Q1,
        Q3,
        median,
        IQR
    );

    return {
        count,
        min: ss.min(numbers),
        max: ss.max(numbers),
        mean,
        median,
        Q1,
        Q3,
        IQR,
        variance: ss.variance(numbers),
        standardDeviation,

        // Additional statistics
        skewness,
        kurtosis,
        mode: modes,
        modeFrequency: maxFrequency,
        percentiles,
        coefficientOfVariation,
        outlierCount,

        // Existing charts
        histogram,
        boxPlot
    };
};

export default calculateStats;
