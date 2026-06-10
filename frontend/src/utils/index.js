/* General */
export function countWords(str) {
    return str.trim().split(/\s+/).length; // Trim removes extra spaces, split divides by whitespace
}

export function findObjectByKeyValue(array, key, value) {
    if (!Array.isArray(array)) {
        throw new Error("First argument must be an array");
    }
    return array.find(obj => obj && obj[key] === value) || null;
}

/* Related to Interview */
export function prepareInterview(name, title){
    const progress=[{Id:1, Question:`Hello ${name}, welcome to the interview for the position of ${title}. Kindly tell me about yourself.`, Answer:""}]
    return progress;
}