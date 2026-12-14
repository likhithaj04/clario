
const isMissingValue = (value) => {
    return (
        value === null ||
        value === undefined ||
        String(value).trim() === "" ||
        String(value).trim().toLowerCase() === "n/a"
    );
};

export default isMissingValue;