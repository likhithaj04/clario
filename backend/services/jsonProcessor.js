
import fs from "fs";
import { parser } from "stream-json";
import { streamArray } from "stream-json/streamers/stream-array.js";
const jsonProcessor = async (filepath) => {
    const input = fs.createReadStream(filepath);

    const jsonStream = input
        .pipe(parser())
        .pipe(streamArray());

    const rows = [];
    const columnSet = new Set();

    let rowCount = 0;

    for await (const { value } of jsonStream) {
        if (
            value === null ||
            typeof value !== "object" ||
            Array.isArray(value)
        ) {
            throw new Error(
                `Invalid dataset structure at record ${rowCount + 1}. Expected an object.`
            );
        }

        rows.push(value);
        rowCount++;

        for (const key of Object.keys(value)) {
            columnSet.add(key);
        }
    }

    if (rowCount === 0) {
        throw new Error("JSON dataset is empty.");
    }

    const columns = [...columnSet];

    return {
        valid: true,
        columns,
        rows,
        metadata: {
            rowCount,
            columnCount: columns.length,
            format: "json"
        }
    };
};

export default jsonProcessor;
