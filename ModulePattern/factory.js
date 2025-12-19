//Types of Employees (Products)
class FullTime {
    salary = 10000;
}

class PartTime {
    salary = 5800;
}

class Contractor {
    salary = 7000;
}

class Freelancer {
    salary = 3000;
}

//Factory / Creator
class EmployeeFactory {
    createEmployee(type) {
        let emp = null;

        switch (type.toLowerCase()) {
            case 'fulltime':
                emp = new FullTime();
                break;
            case 'parttime':
                emp = new PartTime();
                break;
            case 'contractor':
                emp = new Contractor();
                break;
            case 'freelancer':
                emp = new Freelancer();
                break;
            default:
                throw new Error("Invalid employee type");
        }

        emp.type = type; // add type info
        emp.describe = function() {
            console.log(`${this.type.toUpperCase()} Employee → Salary: ₹${this.salary}`);
        };

        return emp;
    }
}

// Usage
const factory = new EmployeeFactory();

const emp1 = factory.createEmployee("fulltime");
const emp2 = factory.createEmployee("parttime");
const emp3 = factory.createEmployee("freelancer");

emp1.describe(); //  FULLTIME Employee → Salary: ₹10000
emp2.describe(); //  PARTTIME Employee → Salary: ₹5800
emp3.describe(); //  FREELANCER Employee → Salary: ₹3000
