import db from "../config/db.js";

export const createUser = (name, email, password, role, callback) => {

    db.run(
        `INSERT INTO users(name,email,password,role)
         VALUES(?,?,?,?)`,
        [name, email, password, role],
        callback
    );
};

export const findUserByEmail = (email, callback) => {

    db.get(
        `SELECT * FROM users WHERE email = ?`,
        [email],
        callback
    );
};