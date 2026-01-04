import { Phone } from "./Phone.js";
import { Rectangle } from "./Rectangle.js";
import { BankAccount } from "./BankAccount.js";
import { Animal, Dog } from "./Animal.js";
import { Vehicle, Car } from "./Vehicle.js";
import { Shape, Circle, Square } from "./Shape.js";
import { Book } from "./Book.js";
import { Student } from "./Person.js";
import { Employee, Manager } from "./Employee.js";

const phone1 = new Phone("Samsung", "S22")
phone1.details()

const rectangle = new Rectangle(2, 7)
console.log(rectangle.area())

const bankAccount = new BankAccount("Avi", 1000)
bankAccount.checkBalance()
bankAccount.deposit(500)
bankAccount.checkBalance()
bankAccount.withdraw(200)
bankAccount.checkBalance()

const animal = new Animal("cat")
const dog = new Dog("Rocky")

Object.setPrototypeOf(dog, animal)

dog.speak()
dog.bark()

const vehicle = new Vehicle("car")
const car = new Car("BMW")
Object.setPrototypeOf(car, vehicle)
car.descrive()
car.info()

const shape = new Shape()
const circle = new Circle(3)
const square = new Square(4)
Object.setPrototypeOf(circle, shape)
Object.setPrototypeOf(square, shape)
console.log(circle.area());
console.log(square.area());

const book = new Book("The Hobbit", "Tolkien")
book.info()

const student = new Student("Alice", "Oxford")
student.greet()
student.study()

const employee = new Employee(4000)
const manager = new Manager(5000)

employee.getSalary()
employee.work()
manager.getSalary()
manager.work()




