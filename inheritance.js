//first see some classes

class Dog{
    constructor(name, age){
        this.name = name;
        this.age = age;
    }
    eat(){
        console.log(`${this.name} is eating`);
    }

    bark(){
        console.log(`${this.name} is barking`);
    }
}

// const dog1 = new Dog('tomy',2);
// console.log(dog1);
// dog1.eat();
class Cat{
    constructor(name,color){
        this.name = name;
        this.color = color;
    }
    eat(){
        console.log(`${this.name} is eating`);
    }

    Meaow(){
        console.log(`${this.name} is meaoing`);
    }
}

class Bird{
    constructor(name,species){
        this.name = name;
        this.species = species;
    }
     eat(){
        console.log(`${this.name} is eating`);
    }
     flying(){
        console.log(`${this.name} is flying`);
    }
}
const bird1 = new Bird('moyna', 'special species');
console.log(bird1);

bird1.flying();