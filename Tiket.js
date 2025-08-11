class Ticket {
    constructor(event, price) {
        this.event = event;
        this.price = price;
    }

    printTicket() {
        console.log(`Event: ${this.event}, Harga: Rp${this.price}`);
    }
}

class VIPTicket extends Ticket {
    printTicket() {
        console.log(`Event: ${this.event}, Harga: Rp${this.price} (VIP)`);
    }
}


function createTicket(event, price) {
    if (price > 100000) {
        return new VIPTicket(event, price);
    } else {
        return new Ticket(event, price);
    }
}

const t1 = createTicket("Konser Musik", 75000);
t1.printTicket(); 
const t2 = createTicket("Konser Musik", 150000);
t2.printTicket(); 