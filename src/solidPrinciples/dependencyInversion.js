class MySQLDatabase {
    save(data) {
        console.log("Saving to MySQL");
    }
}

class UserService {
    constructor() {
        this.db = new MySQLDatabase();
    }

    saveUser(user) {
        this.db.save(user);
    }
}

// UserService is tightly coupled to MySQL. If we move to Firebase, MongoDB or another database, we need to modify UserService
// High-level modules (in this case, UserService) should not depend on low-level modules (MySQLDatabase). Both should depend on abstractions.
// And details should depend on abstractions, not the other way around.

class MySQLDatabase {
    save(data) {
        console.log("Saving to MySQL");
    }
}

class MongoDatabase {
    save(data) {
        console.log("Saving to MongoDB");
    }
}

class UserService {
    constructor(database) {
        this.database = database;
    }

    saveUser(user) {
        this.database.save(user);
    }
}

const mysql = new MySQLDatabase();

const userService = new UserService(mysql);

userService.saveUser({ name: "John" });

// Now the UserService does not depend on the MySQLDatabase. Only its implementation. The type of database can be changed without altering the source code.