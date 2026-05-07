import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import {
    createUser,
    findUserByEmail
} from "../models/userModel.js";

export const register = async (req, res) => {

    const { name, email, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    createUser(
        name,
        email,
        hashedPassword,
        "patient",
        (err) => {

            if (err) {
                return res.json({
                    message: "User already exists"
                });
            }

            res.json({
                message: "Registered Successfully"
            });
        }
    );
};

export const login = (req, res) => {

    const { email, password } = req.body;

    findUserByEmail(email, async (err, user) => {

        if (!user) {
            return res.json({
                message: "User not found"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.json({
                message: "Wrong password"
            });
        }

        const token = jwt.sign(
            {
                id: user.id,
                role: user.role
            },
            "SECRET_KEY"
        );

        res.json({
            token
        });
    });
};