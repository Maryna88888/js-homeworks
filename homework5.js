var services = {
  "стрижка": "60 грн",
  "гоління": "80 грн",
  "Миття голови": "100 грн",

  price: function () {
    let sum = 0;
    for (let key in this) {
      if (typeof this[key] === "string") {
        sum += parseInt(this[key]);
      }
    }
    return sum + " грн";
  },

  minPrice: function () {
    let min = null;

    for (let key in this) {
      if (typeof this[key] === "string") {
        let value = parseInt(this[key]);

        if (min === null || value < min) {
          min = value;
        }
      }
    }

    return min + " грн";
  },

  maxPrice: function () {
    let max = null;

    for (let key in this) {
      if (typeof this[key] === "string") {
        let value = parseInt(this[key]);

        if (max === null || value > max) {
          max = value;
        }
      }
    }

    return max + " грн";
  }
};

services["Розбити скло"] = "200 грн";

console.log(services.price());
console.log(services.minPrice());
console.log(services.maxPrice());