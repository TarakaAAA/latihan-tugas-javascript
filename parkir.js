class ParkingSpot {
    #isOccupied = false; 

    occupy() {
        if (!this.#isOccupied) {
            this.#isOccupied = true;
            console.log("Spot occupied.");
        } else {
            console.log("Spot is already occupied.");
        }
    }

    vacate() {
        if (this.#isOccupied) {
            this.#isOccupied = false;
            console.log("Spot vacated.");
        } else {
            console.log("Spot is already empty.");
        }
    }

    getStatus() {
        return this.#isOccupied;
    }
}

class ElectricParkingSpot extends ParkingSpot {
    occupy(carType) {
        if (carType?.toLowerCase() !== "electric") {
            console.log("Only electric cars allowed");
            return;
        }
        super.occupy();
    }
}


const spot1 = new ParkingSpot();
spot1.occupy(); 
spot1.vacate(); 

const spot2 = new ElectricParkingSpot();
spot2.occupy("electric");   
spot2.occupy("petrol"); 
