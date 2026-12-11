import fs from 'fs'
import { parser } from 'stream-json'

const jsonProcessor = async (filepath) => {
    const input = fs.createReadStream(filepath)

    const jsonStream = input
        .pipe(parser())
        .pipe(streamArray());

    const rows = []
    const columnSet = new Set();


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

    console.log("validated");
    const columns = [...columnSet];

    return {
        columns,
        rows,
        metadata: {
            rowCount,
            columnCount: columns.length,
            format: "json"
        }
    };

}

export default jsonProcessor;