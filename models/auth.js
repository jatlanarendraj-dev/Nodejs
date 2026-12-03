const db = require('../util/database');

module.exports = class User {
    constructor(name, email, password) {
        this.name = name;
        this.email = email;
        this.password = password;
    }

    addUser() {
        return db.execute(
            'INSERT INTO auth (name, email, password) VALUES (?, ?, ?)',
            [this.name, this.email, this.password]
        );
    }

    static findOne(email) {
        console.log('Finding user with email:', email);
        return db.execute('SELECT * from auth where email = ?', [email]);
    }
}