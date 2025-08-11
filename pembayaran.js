class Payment {
    #amount;

    constructor(amount) {
        this.#amount = amount;
    }

    process() {
        console.log(`Memproses pembayaran sebesar ${this.#amount}`);
    }

    getAmount() {
        return this.#amount;
    }
}

class CreditCardPayment extends Payment {
    process() {
        console.log(`Memproses pembayaran kartu kredit sebesar ${this.getAmount()}`);
    }
}


const p1 = new Payment(50000);
p1.process(); 

const p2 = new CreditCardPayment(150000);
p2.process(); 
