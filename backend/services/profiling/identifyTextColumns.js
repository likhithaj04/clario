
import isMissingValue from '../quality/isMissingValue.js'

const identifyTextColumns = (rows, profile) => {

    const textColumns = [];

    for (const [column, details] of Object.entries(profile)) {

        // Only inspect string columns
        if (details.datatype.inferredType !== "string") {
            continue;
        }

        const values = rows
            .map(row => row[column])
            .filter(value => !isMissingValue(value))
            .map(value => String(value).trim());

        if (values.length === 0) continue;

        const totalWords = values.reduce((sum, value) => {
            return sum + value.split(/\s+/).length;
        }, 0);

        const averageWords = totalWords / values.length;

        const averageLength = values.reduce((sum, value) => {
            return sum + value.length;
        }, 0) / values.length;

        const sentenceLikeCount = values.filter(value => {
            return value.split(/\s+/).length >= 5;
        }).length;

        const sentenceLikePercentage =
            (sentenceLikeCount / values.length) * 100;

        // Initial heuristic; tune using real datasets
        const isTextColumn =
            averageWords >= 5 &&
            averageLength >= 30 &&
            sentenceLikePercentage >= 50;

        if (isTextColumn) {
            textColumns.push({
                column,
                averageWords: Number(averageWords.toFixed(2)),
                averageLength: Number(averageLength.toFixed(2)),
                sentenceLikePercentage: Number(
                    sentenceLikePercentage.toFixed(2)
                )
            });
        }
    }

    return textColumns;
};

export default identifyTextColumns;
