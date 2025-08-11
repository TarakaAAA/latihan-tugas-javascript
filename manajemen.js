class Employee {
    #workingHours = 0; 

    logHours(hours) {
        if (hours > 0) {
            this.#workingHours += hours;
            console.log(`Jam kerja ditambah ${hours} jam. Total: ${this.#workingHours} jam`);
        } else {
            console.log("Jam kerja harus positif.");
        }
    }

    getWorkingHours() {
        return this.#workingHours;
    }
}

class RemoteEmployee extends Employee {
    logHours(hours) {
        if (hours > 8) {
            console.log("Exceeded daily work limit");
            return;
        }
        super.logHours(hours);
    }
}


const emp = new RemoteEmployee();
emp.logHours(5); 
emp.logHours(1); 
console.log(`Total jam kerja: ${emp.getWorkingHours()} jam`);
