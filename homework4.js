function checkProbabilityTheory(count) {
let even=0;
let odd=0;
for (let i=0; i<count; i++) {
let num=Math.floor(Math.random()*100);
if (num%2==0) even++;
else odd++;
}
console.log("Кількість згенерованих чисел:", count);
console.log("Парних чисел:", even);
console.log("Непарних чисел:", odd);
console.log("Відсоток парних:", even * 100 / count + "%");
console.log("Відсоток не парних:", odd * 100 / count + "%");
}
checkProbabilityTheory(100);

