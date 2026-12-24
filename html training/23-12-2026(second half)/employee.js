export class Employee {
    firstname;
    lastname;
    email;
    phone;
    salary;
    employeeId;
    designation;

    constructor(firstname, lastname, email, phone, salary, employeeId, designation) {
        this.firstname = firstname;
        this.lastname = lastname;
        this.email = email;
        this.phone = phone;
        this.salary = salary;
        this.employeeId = employeeId;
        this.designation = designation;
    }

    getFullName() {
        return `Full Name: ${this.firstname} ${this.lastname}`;
    }

    calculateAnnualSalary() {
        return this.salary * 12;
    }

    displayEmployeeDetails() {
        const details = [
            `Employee ID: ${this.employeeId}`,
            this.getFullName(),
            `Email: ${this.email}`,
            `Phone: ${this.phone}`,
            `Salary: ${this.salary}`,
            `Designation: ${this.designation}`,
            `Annual Salary: ${this.calculateAnnualSalary()}`
        ].join("\n");

        console.log(details);
        return details;
    }

    updateDesignation(newDesignation) {
        this.designation = newDesignation;
        console.log(`Updated Designation: ${this.designation}`);
    }
}

if (import.meta.main) {
    const emp = new Employee("John", "Doe", "john.doe@example.com", "1234567890", 50000, "E123", "Developer");
    console.log(emp.getFullName());
    emp.updateDesignation("Senior Developer");
    emp.displayEmployeeDetails();
    console.log(emp.calculateAnnualSalary());
}
