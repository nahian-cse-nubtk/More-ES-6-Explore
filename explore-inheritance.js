//parent class

class Animal{
    constructor(name,age){
        this.name = name;
    }
    eat(){
        console.log(`${this.name} is eating`);
    }
}
//child class-1
class Dog extends Animal{
    constructor(name, age){
        super(name);
        this.age = age;
    }
    bark(){
        console.log(`${this.name} is barking`);
    }
}
//child class-2
class Cat extends Animal{
    constructor(name,color){
        super(name);
        this.color = color;
    }

    Meaow(){
        console.log(`${this.name} is meaoing`);
    }
}
//child class-3
class Bird extends Animal{
    constructor(name,species){
        super(name);
        this.species = species;
    }

     flying(){
        console.log(`${this.name} is flying`);
    }
}

const bird1 = new Bird('tia','special');
console.log(bird1);
bird1.eat();

const cat = new Cat('rashian','white');
console.log(cat);
cat.Meaow();

// class --->Template for making objects

//object has
//----->property and method