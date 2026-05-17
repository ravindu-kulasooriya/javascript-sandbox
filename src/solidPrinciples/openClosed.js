class PaymentProcessor {
    process(type) {
        if (type === "paypal") {
            console.log("Processing PayPal");
        }

        if (type === "creditcard") {
            console.log("Processing Credit Card");
        }
    }
}

// In above class, you have to modify the existing code when a new payment method is added.
// You need to be able to add new behavior without changing existing code.

class PayPalPayment {
    process() {
        console.log("Processing PayPal");
    }
}

class CreditCardPayment {
    process() {
        console.log("Processing Credit Card");
    }
}

class PaymentProcessor {
    process(paymentMethod) {
        paymentMethod.process();
    }
}

const processor = new PaymentProcessor();

processor.process(new PayPalPayment());
processor.process(new CreditCardPayment());

// Now you can add new payment methods without changing existing code. This is Polymorphism and Abstraction working together.