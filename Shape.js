
export function Shape(){
    this.area = function(){
        return 0
    }
}

export function Circle(redius){
    this.redius = redius
    this.area = function(){
        return Math.PI * (this.redius ** 2)
    }
}

export function Square(side){
    this.side = side
    this.area = function(){
        return this.side ** 2
    }
}