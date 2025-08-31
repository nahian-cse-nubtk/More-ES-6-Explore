const {marks: totalMarks} = {name: "Rahatul", age: 20, marks: 40};

console.log(totalMarks);

// in the destructuring process we can assign the variable as another name

//not we will practice the dot notation and bracket notation

const student = {
    name: "Rakib Al Hasan",
    1: 50,
    'home-address' : 'kochukhet',
    marks: 50
};
const studentName1 = student.name;
console.log(studentName1);

const studentName2 = student['name'];
console.log(studentName2);

const studentName3 = student['1'];
console.log(studentName3);

console.log(student['home-address']);

//object er modhe thake prottek ta property er value access korte [] notation use kora hoy....colun amra for...in maira dekhi

for(const key in student){
    const value =student[key];
    console.log(value);
}

const subjectMarks = 'marks'
console.log(student[subjectMarks]);

//search: dot notation limitation
