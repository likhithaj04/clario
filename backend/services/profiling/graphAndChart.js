
const createHistogram = (numbers) => {
    if (numbers.length === 0) return [];

    const sorted = [...numbers].sort((a, b) => a - b);

    const min = sorted[0];
    const max = sorted[sorted.length - 1];

    if (min === max) {
        return [{
            start: min,
            end: max,
            count: sorted.length,
            label: String(min)
        }];
    }

    const binCount = Math.ceil(Math.log2(sorted.length) + 1);
    const binWidth = (max - min) / binCount;

    const bins = Array.from({ length: binCount }, (_, index) => {
        const start = min + index * binWidth;
        const end = index === binCount - 1
            ? max
            : min + (index + 1) * binWidth;

        return {
            start,
            end,
            count: 0,
            label: `${start.toFixed(2)} - ${end.toFixed(2)}`
        };
    });

    sorted.forEach(value => {
        let index = Math.floor((value - min) / binWidth);
        index = Math.min(index, binCount - 1);
        bins[index].count++;
    });

    return bins;
};


const createBoxPlot = (numbers, Q1, Q3, median, IQR) => {
    if (numbers.length === 0) return null;

    const sorted = [...numbers].sort((a, b) => a - b);

    const lowerFence = Q1 - 1.5 * IQR;
    const upperFence = Q3 + 1.5 * IQR;

    const normalValues = sorted.filter(
        value => value >= lowerFence && value <= upperFence
    );

    const outliers = sorted.filter(
        value => value < lowerFence || value > upperFence
    );

    return {
        min: normalValues.length ? normalValues[0] : null,
        Q1,
        median,
        Q3,
        max: normalValues.length
            ? normalValues[normalValues.length - 1]
            : null,
        lowerFence,
        upperFence,
        outliers
    };
};

export { createBoxPlot, createHistogram };
