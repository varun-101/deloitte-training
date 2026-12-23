class Employee {
    firstName;
    lastName;
    email;
    phone;
    salary;
    empID;
    designation;

    constructor(firstName, lastName, email, phone, salary, empID, designation) {
        this.firstName = firstName;
        this.lastName = lastName;
        this.email = email;
        this.phone = phone;
        this.salary = salary;
        this.empID = empID;
        this.designation = designation;
    }


    getFullName() {
        return `${this.firstName} ${this.lastName}`;
    }

    calculateAnnualSalary() {
        return this.salary * 12;
    }

    displayEmployeeDetails() {
        console.log(`Employee ID: ${this.empID}`);
        console.log(`Name: ${this.getFullName()}`);
        console.log(`Email: ${this.email}`);
        console.log(`Phone: ${this.phone}`);
        console.log(`Salary: ${this.salary}`);
        console.log(`Annual Salary: ${this.calculateAnnualSalary()}`);
        console.log(`Designation: ${this.designation}`);

        if (typeof document === "undefined") {
            return;
        }

        document.getElementById("result").innerHTML = `
            <p>Employee ID: ${this.empID}</p>
            <p>Name: ${this.getFullName()}</p>
            <p>Email: ${this.email}</p>
            <p>Phone: ${this.phone}</p>
            <p>Salary: ${this.salary}</p>
            <p>Annual Salary: ${this.calculateAnnualSalary()}</p>
            <p>Designation: ${this.designation}</p>
        `;
    }

    updateDesignation(newDesignation) {
        this.designation = newDesignation;  
    }
}

// const emp1 = new Employee("varun", "chandwani", "varunchandwani4@gmail.com", "8407968503", 50000, "E001", "Tech transformation");
// emp1.displayEmployeeDetails();
// console.log(emp1.getFullName());

// console.log(emp1.calculateAnnualSalary());

function updateEmployeeDesignation() {
    const newDesignation = prompt("Enter new designation:");
    if (newDesignation) {
        const employee = readData();
        employee.updateDesignation(newDesignation);
        employee.displayEmployeeDetails();
    }
}

function readData() {
    const empID = document.getElementById("empID").value;
    const designation = document.getElementById("empDesignation").value;
    const firstName = document.getElementById("empFirstName").value;
    const lastName = document.getElementById("empLastName").value;
    const email = document.getElementById("empEmail").value;
    const phone = document.getElementById("empPhone").value;
    const salary = parseFloat(document.getElementById("empSalary").value);

    const employee = new Employee(firstName, lastName, email, phone, salary, empID, designation);
    return employee;
}

function submitForm() {
    const employee = readData();

    employee.displayEmployeeDetails();

    return false;
}

if (typeof module !== "undefined") {
    module.exports = Employee;
}

    
