class BankAccount {
    #balance = 0; // # means private. Cannot be accessed directly from outside the class.

    deposit(amount) {
        if (amount > 0) {
            this.#balance += amount;
        }
    }

    getBalance() { // Need a Get method to access balance. Because its private.
        return this.#balance;
    }
}

const account = new BankAccount();

account.deposit(500);

console.log(account.getBalance()); // Correct way to access balance.

account.#balance = 0; // ERROR.