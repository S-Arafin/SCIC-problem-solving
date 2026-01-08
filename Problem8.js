function capitalizeWords(str) {
    const words = str.split(" ");
    const capitalizedWords = words.map(word => {
        return word.charAt(0).toUpperCase() + word.slice(1);
    });
    return capitalizedWords.join(" ");
}
const inputSentence = "hello world of code";
const result = capitalizeWords(inputSentence);

console.log("Original:", inputSentence);
console.log("Capitalized:", result);