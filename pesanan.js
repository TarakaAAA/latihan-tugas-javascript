class Order {
    #status = "Pending"; 

    get status() {
        return this.#status;
    }

    set status(newStatus) {
        if (newStatus === "Delivered" || newStatus === "Cancelled") {
            this.#status = newStatus;
            console.log(`Status diubah menjadi: ${this.#status}`);
        } else {
            console.log("Status tidak valid. Hanya bisa 'Delivered' atau 'Cancelled'.");
        }
    }
}


const order1 = new Order();
console.log(order1.status); 

order1.status = "Delivered"; 
console.log(order1.status);  

order1.status = "Shipped";  
