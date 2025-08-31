//when some part of the code is wrapped, that part is not accessable outside the class, but that part is accessable inside the class

// process of doing encapsulation: #variable-name

class Vehicle{
    #tin
    constructor(type, brand, price){
        this.type = type;
        this.brand = brand;
        this.price = price;
        this.#tin = 'dslj23wer';
    }
    getThis(){
        console.log(this.#tin);
        //ata te ai created object ta e print korbe..this bolte je object ta create korar jonno bola hoise ota ke e indicate kore
    }
    getPrice(){
        return this.price;
    }
}

const car1 = new Vehicle('high deck','toyota',1500000);
console.log(car1.price);
console.log(car1.#tin);
// car1.getThis()
