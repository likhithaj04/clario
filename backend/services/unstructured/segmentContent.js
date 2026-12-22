
const segmentContent = (parsedDocument) => {
    if (!parsedDocument?.text) {
        throw new Error("No document content available for segmentation");
    }

    const paragraphs = parsedDocument.text
        .split(/\n\s*\n/)
        .map(paragraph => paragraph.trim())
        .filter(Boolean);

    const segments = paragraphs.map((content, index) => ({
        segmentId: `SEG_${index + 1}`,
        type: "text",
        content,
        characterCount: content.length
    }));

    return {
        segments,
        metadata: {
            ...parsedDocument.metadata,
            segmentCount: segments.length
        }
    };
};

export default segmentContent;
