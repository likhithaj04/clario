import ExcelJS from "exceljs";

//XLXS VALIDATORS
const xlxsProcessor = async (filepath) => {
  const workbookReader = new ExcelJS.stream.xlsx.WorkbookReader(filepath, {
    worksheets: "emit",
    sharedStrings: "cache",
    hyperlinks: "ignore",
    styles: "ignore"
  })

  const sheets = [];

  for await (const worksheet of workbookReader) {
    const rows = [];
    // const columnSet = new Set();

    let rowCount = 0;
    let columnCount = 0;
    for await (const row of worksheet) {
      const values = row.values.slice(1);

      rows.push(values);
      rowCount++;

      columnCount = Math.max(columnCount, values.length);

      // Collect column positions.
      // values.forEach((value, index) => {
      //   if (value !== null && value !== undefined && value !== "") {
      //     columnSet.add(index);
      //   }
      // });
    }
    if (rowCount === 0) {
      sheets.push({
        sheetName: worksheet.name,
        columns: [],
        rows: [],
        metadata: {
          rowCount: 0,
          columnCount: 0
        }
      });

      continue;
    }
    const firstRow = rows[0];

    const columns = Array.from(
      { length: columnCount },
      (_, index) => {
        const header = firstRow[index];

        return header !== null &&
          header !== undefined &&
          String(header).trim() !== ""
          ? String(header)
          : `Column_${index + 1}`;
      }
    )
    const dataRows = rows.slice(1);

    const formattedRows = dataRows.map(row => {
      const obj = {};

      columns.forEach((column, index) => {
        obj[column] = row[index] ?? null;
      });

      return obj;
    });


    sheets.push({
      sheetName: worksheet.name,
      columns,
      rows: formattedRows,
      metadata: {
        hasHeader: true,
        rowCount: dataRows.length,
        columnCount
      }
    });
  }


  if (sheets.length === 0) {
    throw new Error("Excel workbook contains no worksheets.");
  }
  console.log("validated");


  return {
    valid: true,

    sheets,
    metadata: {
      format: "xlsx",
      sheetCount: sheets.length
    }
  };
}

export default xlxsProcessor;