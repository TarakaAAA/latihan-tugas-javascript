class Airplane {
    #altitude = 0; 

    ascend(meters) {
        this.#altitude = Math.min(this.#altitude + meters, 12000);
    }

    descend(meters) {
        this.#altitude = Math.max(this.#altitude - meters, 0);
    }

    getAltitude() {
        return this.#altitude;
    }
}

class Jet extends Airplane {
    ascend(meters) {
        super.ascend(meters * 2); 
    }
}


const jet = new Jet();
jet.ascend(3000); 
console.log(`Ketinggian sekarang: ${jet.getAltitude()} meter`);

jet.ascend(4000); 
console.log(`Ketinggian bertambah: ${jet.getAltitude()} meter`); 

jet.descend(5000); 
console.log(`Ketinggian menurun: ${jet.getAltitude()} meter`); 
