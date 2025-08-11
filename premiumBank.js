class Account {
    #balance = 0;

    constructor(initialBalance = 0) {
        this.#balance = initialBalance;
    }

    showBalance() {
        console.log(`Saldo anda adalah: ${this.#balance}`);
    }

    getBalance() {
        return this.#balance;
    }
}

class PremiumAccount extends Account {
    showBalance() {
        console.log(`Saldo anda adalah: ${this.getBalance()} (Akun Premium)`);
    }
}

// Contoh penggunaan
const acc1 = new Account(500000);
acc1.showBalance(); 

const acc2 = new PremiumAccount(1500000);
acc2.showBalance(); 