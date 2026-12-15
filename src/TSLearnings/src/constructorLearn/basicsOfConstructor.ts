


class Employee {

    empName: string
    empID: number
    empGender: string
    empAge: number
    empSalary: number
    empIsActive: boolean
    empDepartment: string
    empAddress: string
    empContact: number
    empAttendance: number
    static training: string = "QT"

    constructor(namee: string, id: number, gender: string, age: number, salary: number, isActive: boolean, department: string, address: string, contact: number, attendance: number) {

        this.empName = namee
        this.empID = id
        this.empGender = gender
        this.empAge = age
        this.empSalary = salary
        this.empIsActive = isActive
        this.empDepartment = department
        this.empAddress = address
        this.empContact = contact
        this.empAttendance = attendance
    }
    displayDetails():void {
        console.log("Employee name is ---> " + this.empName)
        console.log("Employee ID is ---> " + this.empID)
        console.log("Employee gender is ---> " + this.empGender)
        console.log("Employee age is ---> " + this.empAge)
        console.log("Employee salary is ---> " + this.empSalary)
        console.log("Employee is active ---> " + this.empIsActive)
        console.log("Employee department is ---> " + this.empDepartment)
        console.log("Employee address is ---> " + this.empAddress)
        console.log("Employee contact is ---> " + this.empContact)
        console.log("Employee attendance is ---> " + this.empAttendance)
        console.log(Employee.training)
        console.log("-------------------------------")
    }

    showAttendance() {
        console.log("Employee name is ---> " + this.empName)
        console.log("Employee ID is ---> " + this.empID)
        console.log("Employee attendance is ---> " + this.empAttendance)
    }



}

let a: Employee = new Employee("Ram", 1, "Male", 30, 50000, true, "IT", "123 Main St", 1234567890, 95);
a.displayDetails()
let b: Employee = new Employee("Krish", 2, "Male", 28, 60000, true, "HR", "456 Elm St", 9876543210, 85);
b.displayDetails()




a.showAttendance()