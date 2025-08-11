class Account {
    #balance = 0; 

    constructor(initialBalance = 0) {
        this.#balance = Math.max(initialBalance, 0);
    }

    deposit(amount) {
        if (amount > 0) {
            this.#balance += amount;
            console.log(`Setor: Rp${amount}, Saldo sekarang: Rp${this.#balance}`);
        } else {
            console.log("Jumlah setoran harus positif.");
        }
    }

    withdraw(amount) {
        if (amount > 0 && amount <= this.#balance) {
            this.#balance -= amount;
            console.log(`Tarik: Rp${amount}, Saldo sekarang: Rp${this.#balance}`);
        } else {
            console.log("Penarikan gagal. Saldo tidak mencukupi.");
        }
    }

    getBalance() {
        return this.#balance;
    }
}

class SavingsAccount extends Account {
    withdraw(amount) {
        const maxWithdrawal = this.getBalance() * 0.5;
        if (amount > maxWithdrawal) {
            console.log(`Penarikan gagal. Maksimal penarikan adalah 50% dari saldo (${maxWithdrawal}).`);
        } else {
            super.withdraw(amount);
        }
    }
}


const acc = new SavingsAccount(100000);
acc.deposit(50000);   
acc.withdraw(80000);  
acc.withdraw(70000); 
