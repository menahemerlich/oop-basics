
export function Vehicle (type){
    this.type = type
    this.descrive = function(){
        console.log(`This is a ${this.type}`);
    }
}

export function Car (brand){
    this.brand = brand
    this.info = function(){
        console.log(`This is a ${this.brand} ${this.type}`); 
    }
}