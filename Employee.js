
export class Employee{
    #salary
    constructor(salary){
        this.#salary = salary
    }

    getSalary(){
        console.log(this.#salary)
    }

    work(){
        console.log("Employee is working");
    }
}

export class Manager extends Employee{
    work(){
        console.log("Menager is managing");
        
    }
}