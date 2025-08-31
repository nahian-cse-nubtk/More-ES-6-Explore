// work of the this keyword

class Vehicle{
    constructor(type, brand, price){
        this.type = type;
        this.brand = brand;
        this.price = price;
    }
    getThis(){
        console.log(this);
        //ata te ai created object ta e print korbe..this bolte je object ta create korar jonno bola hoise ota ke e indicate kore
    }
    getPrice(){
        return this.price;
    }
}

const car1 = new Vehicle('high deck','toyota',1500000);
// console.log(car1);

// car1.getThis();
// console.log(car1.getPrice());

// now we see this in our manual crated object

const student = {
    name: 'rahul',
    score: 1000,
    getScore: function(){
        console.log(this);
    },
    getScoreArrow: ()=>{
        console.log(this);
    }
}
// student.getScore();
// student.getScoreArrow();
console.log(this);