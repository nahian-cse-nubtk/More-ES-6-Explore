//nested object a optional chain use kora hoy........

const student = {
    name: 'Rafid',
    1: 50,
    family: {
        title: 'Shaikh',
        // mother:{
        //     name: 'noor jahan',
        //     age: 45
        // }
    },
    marks: 50
};

// console.log(student.family.mother.name);
// console.log(student.family.mother.age);

//optional chain ? : property khuje gia jodi kokhono na pay taile jaikhane pabe nah oikhane stop hoy jabe, ata total program terminate thake bachno er jonno, onak somoy property khujte gia na o pawa jaite pare. let see an example....

//search in chatGPT: what is optional chain in js

console.log(student.family.mother?.name)

//aikhane property khuje na pawa te undefined message dise and oikhane thaima gase but error khay nai...