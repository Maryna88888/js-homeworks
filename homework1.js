  /*
JS Homework 1
Type coercion and operators
*/

// ---------- 1 ----------
// '10' + (5 === 6)
console.log('10' + (5 === 6));
// (5 === 6) -> false
// '10' + false -> "10false"

// ---------- 2 ----------
// null == ""
console.log(null == "");
// null == undefined -> true
// null з іншими значеннями -> false

// ---------- 3 ----------
// 3 ** (9 / 3)
console.log(3 ** (9 / 3));
// 9 / 3 -> 3
// 3 ** 3 -> 27

// ---------- 4 ----------
// !!'false' == !!'true'
console.log(!!'false' == !!'true');
// 'false' -> truthy -> true
// 'true'  -> truthy -> true
// true == true

// ---------- 5 ----------
// 0 || '0' && 1
console.log(0 || '0' && 1);
// '0' && 1 -> 1
// 0 || 1 -> 1

// ---------- 6 ----------
// (+null == false) < 1
console.log((+null == false) < 1);
// +null -> 0
// 0 == false -> true
// true < 1 -> false

// ---------- 7 ----------
// false && true || true
console.log(false && true || true);
// false && true -> false
// false || true -> true

// ---------- 8 ----------
// false && (false || true)
console.log(false && (false || true));
// false || true -> true
// false && true -> false

// ---------- 9 ----------
// (+null == false) < 1 ** 5
console.log((+null == false) < 1 ** 5);
// 1 ** 5 -> 1
// true < 1 -> false

// ---------- 10 ----------
// 'number' + 3 + 3
console.log('number' + 3 + 3);
// 'number' + 3 -> "number3"
// "number3" + 3 -> "number33"

// ---------- 11 ----------
// null + 3
console.log(null + 3);
// null -> 0
// 0 + 3 -> 3

// ---------- 12 ----------
// 5 && "qwerty"
console.log(5 && "qwerty");
// 5 truthy -> повертається "qwerty"

// ---------- 13 ----------
// +'40' + '2' + 'hillel'
console.log(+'40' + '2' + 'hillel');
// +'40' -> 40
// 40 + '2' -> "402"
// "402" + "hillel" -> "402hillel"

// ---------- 14 ----------
// '10' - 5 === 6
console.log('10' - 5 === 6);
// '10' -> 10
// 10 - 5 -> 5
// 5 === 6 -> false

// ---------- 15 ----------
// true + false
console.log(true + false);
// true -> 1
// false -> 0
// 1 + 0 -> 1

// ---------- 16 ----------
// '4px' - 3
console.log('4px' - 3);
// '4px' -> NaN
// NaN - 3 -> NaN

// ---------- 17 ----------
// '4' - 3
console.log('4' - 3);
// '4' -> 4
// 4 - 3 -> 1

// ---------- 18 ----------
// '6' + 3 ** 0
console.log('6' + 3 ** 0);
// 3 ** 0 -> 1
// '6' + 1 -> "61"

// ---------- 19 ----------
// 12 / '6'
console.log(12 / '6');
// '6' -> 6
// 12 / 6 -> 2
