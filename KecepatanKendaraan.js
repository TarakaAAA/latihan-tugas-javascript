class Vehicle {
    #speed = 0; 

    constructor(initialSpeed = 0) {
        this.#speed = Math.min(Math.max(initialSpeed, 0), 180);
    }

    accelerate(amount) {
        this.#speed = Math.min(this.#speed + amount, 180);
    }

    brake(amount) {
        this.#speed = Math.max(this.#speed - amount, 0);
    }

    getSpeed() {
        return this.#speed;
    }
}

class Car extends Vehicle {
    accelerate(amount) {
        console.log("Car accelerating");
        super.accelerate(amount);
    }
}


const myCar = new Car(50);
myCar.accelerate(30); 
console.log(`Kecepatan: ${myCar.getSpeed()} km/jam`);

myCar.brake(10);
console.log(`Kecepatan: ${myCar.getSpeed()} km/jam`);
