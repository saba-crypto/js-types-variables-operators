const name = prompt("name");
const text = confirm(`Are You Sure That ${name} is Your Real Name?`);
alert("The Name was Successfully Authorized!");

const undef = undefined;
const nan = NaN;
const nulll = null;
const string = "string";
const number = 1;
const object = { keyvalue: "pairs" };
const array = [2, 3, 4, 10];
const funct = () => {};
const bool = true;

//ტიპები

document.write("<h2>შედეგები</h2>");
document.write(`<p>undefined: ${typeof undef}</p>`);
document.write(`<p>Nan: ${typeof nan}</p>`);
document.write(`<p>null: <b>${typeof nulll}</b></p>`);
document.write(`<p>string: ${typeof string}</p>`);
document.write(`<p>number: ${typeof number}</p>`);
document.write(`<p>function: ${typeof funct}</p>`);
document.write(`<p>boolean: ${typeof bool}</p>`);
document.write(`<p>array: ${typeof array}</p>`);
document.write(`<p>შედარებები კონსოლშია</p>`);

const compare1 = typeof number === typeof nan;
console.log(`number = Nan: ${compare1}`);

const compare2 = typeof array === typeof object;
console.warn(`object = array: ${compare2}`);

const compare3 = typeof nulll === typeof array;
console.error(`null = array: ${compare3}`);
