class Animal {
    #energy = 0; 

    constructor(initialEnergy = 0) {
        this.#energy = Math.min(Math.max(initialEnergy, 0), 100);
    }

    eat(amount) {
        this.#energy = Math.min(this.#energy + amount, 100);
        console.log(`Makan: energi sekarang ${this.#energy}`);
    }

    sleep(hours) {
        this.#energy = Math.min(this.#energy + hours * 10, 100);
        console.log(`Tidur ${hours} jam: energi sekarang ${this.#energy}`);
    }
}

class Dog extends Animal {
    eat(amount) {
        super.eat(amount * 1.5);
    }
}


const dog = new Dog(20);

dog.eat(10);    
dog.sleep(3);   
