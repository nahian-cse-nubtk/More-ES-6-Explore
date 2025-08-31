//array thake conditon er upor base kore upadan gula ke akta array er modha alada kore ante filter help kore

const numbers = [2,3,2,5,6,8,9,20,30,36,33,44,55];

const graterThan10 = numbers.filter(x=> x>10);
//filter o kintu return kore

// console.log(graterThan10);

// ever number filter kore ber korbo amra

const evenNumber = numbers.filter(num=>num%2===0);
console.log(evenNumber);
