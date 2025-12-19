//1) Clouser;- combination of function bundle together.
function createBankAccount(){
    let balance = 1000;

    return {
        deposit(amount){
            balance += amount;
            console.log(`Deposited ${amount}. New balance: ${balance}`);
        },


        withdraw(amount){
            balance -= amount;
            console.log(`abcwithdraw ${amount}. New balance: ${balance}`);
        }
    };
}

const account = createBankAccount();
account.deposit(500);
account.withdraw(200);