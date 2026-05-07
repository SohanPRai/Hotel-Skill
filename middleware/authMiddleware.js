import jwt from "jsonwebtoken";

export const verifyToken = (req, res, next) => {

    const token = req.headers.authorization;

    if (!token) {

        return res.json({
            message: "No Token"
        });
    }

    try {

        const decoded = jwt.verify(
            token,
            "SECRET_KEY"
        );

        req.user = decoded;

        next();

    } catch {

        res.json({
            message: "Invalid Token"
        });
    }
};