function countWords(str) {
    return str.trim().split(/\s+/).length; // Trim removes extra spaces, split divides by whitespace
}

export default countWords;
