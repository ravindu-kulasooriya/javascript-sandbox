class UserService {
    saveUser(user) {
        // save to database
    }

    sendEmail(user) {
        // send welcome email
    }

    generateReport() {
        // generate analytics report
    }
}

// Above is what this principle fixes. UserService class has 3 responsibilities.
// A class should only have one reason to change. Which means only one responsibility.

class UserRepository {
    save(user) {
        console.log("Saving user");
    }
}

class EmailService {
    sendWelcomeEmail(user) {
        console.log("Sending email");
    }
}

class ReportService {
    generate() {
        console.log("Generating report");
    }
}

// This is when Single Responsibility is applied.