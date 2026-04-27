function sumValues(num1, num2, add) {
  if (add === false) {
    return false;
  }

  if (typeof num1 !== "number" || typeof num2 !== "number") {
    return false;
  }

  let result = 0;
  result = num1 + num2;
  return result;
}

function discountPrices(prices, discount) {
  if (!Array.isArray(prices) || prices.length === 0 || typeof discount !== "number") {
    return false;
  }

  let discounted = [];

  for (let i = 0; i < prices.length; i++) {
    let discountedPrice = prices[i] * (1 - discount);
    discounted.push(discountedPrice);
  }

  return discounted;
}

module.exports = { sumValues, discountPrices };