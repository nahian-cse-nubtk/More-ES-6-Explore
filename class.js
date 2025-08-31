//class keyword dia class declare hoy er por class er nam er first letter borohat hobe, class er modhe property ar method thake, constructor property gula dia object toiri kore day....

//class has the feature of ----> encapsulation, inheritance

//let see

// class declare system: class Player{ property, method}

class Player{

    constructor(name,age){
        // console.log('constructor is called automatically when new object is created');

        this.name = name;
        this.age = age;
        this.location = 'bangladesh';
    }
    goal(){
        console.log('score');
    }
    getTeamName(){
        return 'barsha';
    }
}

// const player1 =  new Player();

const player2 = new Player('Shakib Al Hasan',40);
player2.goal();
console.log(player2.getTeamName());

console.log(player2);