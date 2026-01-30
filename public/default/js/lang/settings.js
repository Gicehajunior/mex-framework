const lang = {
    // response errors and statements
    res: {
        invalid_json_exception: "Invalid JSON response",
    },
};


if (typeof window !== "undefined") {
    window.lang = lang;
}

export default lang;