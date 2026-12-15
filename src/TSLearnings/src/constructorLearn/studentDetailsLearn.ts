

class Student {

    //Student details
    name: string
    rollNO: number
    gender: string
    isActive: boolean
    static intuits: string = "QT"

    displayDetails() {
        console.log("Student name is ---> "+this.name)
        console.log(this.rollNO)
        console.log(this.gender)
        console.log(this.isActive)
        console.log(Student.intuits)
        console.log("-------------------------------")
    }
}

let stu1: Student = new Student()
stu1.name = "Ram"
stu1.rollNO = 101
stu1.gender = "male"
stu1.isActive = true
stu1.displayDetails()
let stu2: Student = new Student()
stu2.name = "Krish"
stu2.rollNO = 102
stu2.gender = "male"
stu2.isActive = true
stu2.displayDetails()




