const num = Number(prompt("რიცხვი: "));
document.write("<h2>შედეგები</h2>");
const result = num + 30 - (((40 * 19) / 2) % 100);
let increasedResult = result;
increasedResult++;
let decreasedResult = result;
decreasedResult--;
document.write(
  `<p>result = ${num} + 30 - (((40 * 19) / 2) % 100) = ${result}</p>`,
);

document.write(`<p>result++ = ${increasedResult}</p>`);

document.write(`<p>result-- = ${decreasedResult}</p>`);

const isEqual = result === increasedResult;
const isMore = result > increasedResult;
const isLess = result < increasedResult;
const isNotEqual = result != increasedResult;

document.write(`<p>result === result++: ${isEqual}</p>`);
document.write(`<p>result > result++: ${isMore}</p>`);
document.write(`<p>result < result++: ${isLess}</p>`);
document.write(`<p>result != result++: ${isNotEqual}</p>`);
