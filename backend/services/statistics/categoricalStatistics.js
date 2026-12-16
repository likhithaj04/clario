import isMissingValue from "../quality/isMissingValue.js";


const calculateCategoricalStats = (values) => {

    const validValues = values.filter( value => !isMissingValue(value));

       if (validValues.length === 0) {
        return {
            count: 0,
            uniqueCount: 0,
            mostFrequent: null,
            frequencies: []
        };
    }

    const frequencyMap = new Map();

    validValues.forEach(value => {
        const key = String(value);

        frequencyMap.set( key,(frequencyMap.get(key) || 0) + 1 );
    });

    const frequencies = [...frequencyMap.entries()]
        .map(([value, count]) => ({
            value,
            count,
            percentage: Number(((count / validValues.length) * 100).toFixed(2)
            )
        })).sort((a, b) => b.count - a.count);

    return {
        count: validValues.length,
        uniqueCount: frequencies.length,

        mostFrequent: frequencies.length > 0
            ? frequencies[0].value
            : null,

        frequencies
    };
};



export default calculateCategoricalStats;