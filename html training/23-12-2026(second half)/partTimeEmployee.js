import { Employee } from "./employee.js";

export class PartTimeEmployee extends Employee {
    hoursPerWeek;

    constructor(firstname, lastname, email, phone, salary, employeeId, designation, hoursPerWeek) {
        super(firstname, lastname, email, phone, salary, employeeId, designation);
        this.hoursPerWeek = hoursPerWeek;

    }

    displayEmployeeDetails() {
        const details = super.displayEmployeeDetails();
        const hours = `Hours per Week: ${this.hoursPerWeek}`;
        console.log(hours);
        return details + "\n" + hours;
    }

    calculatePartTimeSalary() {
        const hourlyRate = this.salary / (52 * this.hoursPerWeek);
        const partTimeSalary = hourlyRate * this.hoursPerWeek * 4; // Assuming 4 weeks in a month
        return partTimeSalary;
    }
}

if (import.meta.main) {
    const partTimeEmp = new PartTimeEmployee(
        "Asha", "Rao", "asha@example.com", "0000000000",
        25000, "PT001", "Part-Time Developer", 20
    );

    partTimeEmp.displayEmployeeDetails();
    partTimeEmp.updateDesignation("Part-Time Senior Developer");
    partTimeEmp.displayEmployeeDetails();
}
