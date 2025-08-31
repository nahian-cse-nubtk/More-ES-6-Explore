const student =[
    {id: 1, name: 'abul', marks: 50},
    {id: 2, name: 'babul', marks: 55},
    {id: 3, name: 'chabul', marks: 99},
    {id: 4, name: 'kabul', marks: 98}
];

const names = student.map(student=> student.name);
console.log(names);

const marks = student.map(s=> s.marks*2);
console.log(marks);

const goodStudent= student.map(s=> s.marks>80);

const goodStudent1= student.find(s=> s.marks>80);
console.log(goodStudent);
console.log(goodStudent1);