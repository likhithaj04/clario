const detectType = (value) => {
   if (value === null || value === undefined ||(typeof value === "string" &&(value.trim() === "" || value.trim().toLowerCase() === "n/a"))) {
    return "missing";
}
    if (typeof value === "number") {
        return Number.isFinite(value) ? "number" : "invalid";
    }

    if (typeof value === "boolean") {
        return "boolean";
    }
    if (typeof value === "string") {
        const trimmed = value.trim();

        if (trimmed === "") {
            return "missing";
        }

        if (!isNaN(trimmed) && isFinite(Number(trimmed))) {
            return "number";
        }

        if (trimmed.toLowerCase() === "true" ||
            trimmed.toLowerCase() === "false") {
            return "boolean";
        }

        return "string";
    }
    return "other"

}

const inferDataType = (values) => {
    const typeCounts = new Map()
    let missingCount = 0

    for (let value of values) {
        const type = detectType(value)

      if (type === "missing") {
    missingCount++;
    continue;
}

        typeCounts.set(type, (typeCounts.get(type) || 0) + 1);

    }

    
        if (typeCounts.size === 0) {
            return {
                inferredType: "empty",
                missingCount,
                consistency: 0
            };
        }

    const sortedTypes = [...typeCounts.entries()]
        .sort((a, b) => b[1] - a[1]);

        

    const [dominantType, dominantCount] = sortedTypes[0];

    const validCount = values.length - missingCount;

    

    return {
        inferredType: dominantType,
        missingCount,
        validCount,
        consistency: (dominantCount / validCount) * 100,
        typeCounts: Object.fromEntries(typeCounts)
    };
}

// export { detectType, inferDataType};

export { detectType };
export default inferDataType;