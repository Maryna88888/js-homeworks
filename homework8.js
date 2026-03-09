const str = "Wonderful Joyful Happiness Time Task Apple";
const pattern = /\b[^Aa\s]{6,}\b/g;

console.log(str.match(pattern));