import {parse} from 'csv-parse'
import fs from 'fs'


const csvProcessor=async(filepath)=>{

    const parser=fs.createReadStream(filepath).pipe(
       parse({
      bom: true,
      skip_empty_lines: false,
      relax_column_count: true,
      cast: false,
      trim: false
    })
    )
            const rows = [];

     for await(let record of parser){
  //  rowCount++
       rows.push(record);

    }

  if (rows.length === 0) {
            throw new Error("CSV file is empty.");

    }
      console.log("validated");
  
      const columnCount=Math.max(...rows.map(row=>row.length))

      const firstRow=rows[0]

      const hasHeader=firstRow.every(value=> value.trim()!="" && isNaN(Number(value)))

const columns = hasHeader ? firstRow.map(value => value): Array.from(
        { length: columnCount },
        (_, index) => `Column_${index + 1}`);
    const dataRows = hasHeader ? rows.slice(1) : rows;

    return {
          valid: true,

    columns,
    rows: dataRows,

    metadata: {
      hasHeader,
      rowCount: dataRows.length,
      columnCount
    },

    originalData: {
      rows,
      rowCount: rows.length
    }
  };
}

export default csvProcessor;