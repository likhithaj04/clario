import profileDataset from "./profileDataSet.js";

const processDataset = async (result) => {

    let profiles;

    if (result.metadata.format === "xlsx") {
        profiles = result.sheets.map(sheet => ({
            sheetName: sheet.sheetName,
            profile: profileDataset(sheet.rows)
        }));

    } else {
        profiles = profileDataset(result.rows);
    }

    return {
        profiles
    };
};

export default processDataset;