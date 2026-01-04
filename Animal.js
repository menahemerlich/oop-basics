
export function Animal (name){
    this.name = name
    this.speak = function (){
            console.log(`${this.name} makes a sound`);
        }
    }


export function Dog (name){
    Animal.call(this, name)
    this.bark = function (){
        console.log(`${this.name} barks`);
}

}