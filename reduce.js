//reduce a 2 jinis ase ta, akta holo accumulator and current

const numbers = [4,56,78,99,54,44,33,64];

let sum = 0;

for(const num of numbers){
    sum = sum + num;
}

// console.log(sum);

//we can do this using reduce function ---->reduce((acc,curr))

const total = numbers.reduce((acc,curr)=> acc+curr,0);
console.log(total);
