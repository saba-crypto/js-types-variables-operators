const video = document.querySelector(".demo-video");
video.pause();
let s1 = prompt("num1:");
var s2 = prompt("num2:");
const s3 = prompt("num3:");
display();
const n1 = Number(s1);
var n2 = Number(s2);
let n3 = Number(s3);

// არითმეტიკა
let sum = n1 + n2 + n3;
let difference = n1 - n2 - n3;
let product = n1 * n2 * n3;
let quotient = n1 / n2;
let remainder = n1 % n2;

// ++ და --
let increasedN1 = n1;
increasedN1++;
let decreasedN2 = n2;
decreasedN2--;

// შედარება
let eqLoose = s1 == n1;
let eqStrict = s1 === n1;
let notEq = n1 != n2;
let greater = n1 > n2;
let less = n1 < n2;
let greaterEq = n1 >= n2;
let lessEq = n1 <= n2;

// typeof
let typeS1 = typeof s1;
let typeN1 = typeof n1;

//document write
document.write(`<h2> შედეგები</h2>`);
document.write(`<p>რიცხვი1: ${n1}</p>`);
document.write(`<p>რიცხვი2: ${n2}</p>`);
document.write(`<p>რიცხვი3: ${n3}</p>`);
document.write(`<hr>`);
document.write(`<p><strong>არითმეტიკა:</strong></p>`);
document.write(`<p>ჯამი: (n1 + n2 + n3): ${sum}</p>`);
document.write(`<p>სხვაობა (n1 - n2 - n3): ${difference}</p>`);
document.write(`<p>ნამრავლი (n1 * n2 * n3): ${product}</p>`);
document.write(`<p>გაყოფა (n1 / n2): ${quotient}</p>`);
document.write(`<p>ნაშთი (n1 % n2): ${remainder}</p>`);
document.write(`<p>++ გამოყენების შემდეგ (რიცხვი1): ${increasedN1}</p>`);
document.write(`<p>-- გამოყენების შემდეგ (რიცხვი2): ${decreasedN2}</p>`);
document.write(`<hr>`);
document.write(`<p><strong>შედარებები:</strong></p>`);
document.write(`<p>s1 == n1: ${eqLoose}</p>`);
document.write(`<p>s1 === n1: ${eqStrict}</p>`);
document.write(`<p>n1 != n2: ${notEq}</p>`);
document.write(`<p>n1 > n2: ${greater}</p>`);
document.write(`<p>n1 < n2: ${less}</p>`);
document.write(`<p>n1 >= n2: ${greaterEq}</p>`);
document.write(`<p>n1 <= n2: ${lessEq}</p>`);
document.write(`<hr>`);
document.write(`<p><strong>ტიპი</strong></p>`);
document.write(`<p>typeof რიცხვი1: ${typeN1}</p>`);

function display() {
  video.style.display = "block";
  video.play();
  video.volume = 0.4;
  setTimeout(() => {
    video.style.display = "none";
  }, 10000);
}
