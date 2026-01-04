
export function BankAccount (owner, balance){
    this.owner = owner
    this.balance = balance
}

BankAccount.prototype.deposit = function(amount){
    this.balance += amount
}

BankAccount.prototype.withdraw = function(amount){
    if ((this.balance - amount) > 0){
        this.balance -= amount
    }
}

BankAccount.prototype.checkBalance = function (){
    console.log(`balance [${this.owner}]: ${this.balance}`);
}