//amra akhon prottek ta kono akta array er modho thake prottek ta number ke double kore notun akta array te rakhbo...

const numbers = [2,3,4,5,6,7];
const double = [];

for(const number of numbers){
    const result = number*2;
    double.push(result);
}
// console.log(double);

// now we will dot it easily using map method

// map method ta array er prottek ta upadan er upor kicu akta kore amader nirdashona ba define kora function er upor base kore and oi same array ta e abar return kore..........lets see....

const nums = [5,3,6,7,8,9,12,23];

doubleIt = x => x*2;
const doubled = nums.map(doubleIt);

// console.log(doubled);

//we write the function directly inside the map method

const doubledd = nums.map(x => x*2);
// console.log(doubledd);

const fiveTimes = nums.map(x=>x*5);

// console.log(fiveTimes);

const square = nums.map(x=>x*x);
// console.log(square);

// amra string er upor o maping korte pari let see...

const friends = [ 'abul', 'babul', 'sabul', 'kabul','mokbul'];

const nameLength = friends.map(n=>n.length);
// console.log(nameLength);

//we want to see the first letter of every string of the array with uppercase of them

const firstLetter = friends.map(name=> name[0].toUpperCase());
// console.log(firstLetter);

//maping kore amra array er index gula paite pari

const result = nums.map((num,index)=> {
    // console.log(num*index);
    return index;
})
console.log(result);