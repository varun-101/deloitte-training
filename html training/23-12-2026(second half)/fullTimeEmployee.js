import Employee from './employee.js';
class FullTimeEmployee extends Employee {
    scheduledTime;

    constructor(firstName, lastName, email, phone, salary, empID, designation, scheduledTime) {
        super(firstName, lastName, email, phone, salary, empID, designation);
        this.scheduledTime = scheduledTime;
    }

    displayFullTimeEmployeeDetails() {
        super.displayEmployeeDetails();
        console.log(`Scheduled Time: ${this.scheduledTime}`);

        if (typeof document === "undefined") {
            return;
        }

        document.getElementById("result").innerHTML += `
            <p>Scheduled Time: ${this.scheduledTime}</p>
        `;
    }
}

const fullTimeEmp1 = new FullTimeEmployee("John", "Doe", "john.doe@example.com", "123-456-7890", 60000, "FT001", "Full-Time Employee", "9:00 AM - 5:00 PM");
fullTimeEmp1.displayFullTimeEmployeeDetails();
