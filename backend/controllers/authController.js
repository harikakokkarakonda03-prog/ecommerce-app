const db = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const SECRET_KEY = "mysecretkey";

// ================= REGISTER =================
exports.register = (req, res) => {

    const { name, email, password, role } = req.body;

   const userRole = role || "user";

// CHECK IF EMAIL EXISTS
db.query(
    "SELECT * FROM users WHERE email = ?",
    [email],
    (err, result) => {

        if (err) {
            return res.status(500).send(err);
        }

        if (result.length > 0) {
            return res.send("Email already registered");
        }

        bcrypt.hash(password, 10, (err, hash) => {

            if (err) {
                return res.status(500).send(err);
            }

            db.query(
                "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)",
                [name, email, hash, userRole],
                (err) => {

                    if (err) {
                        return res.status(500).send(err);
                    }

                    res.send("User registered successfully");
                }
            );
        });
    }
);
};
       

// ================= LOGIN =================
exports.login = (req, res) => {

    const { email, password } = req.body;

    db.query(
        "SELECT * FROM users WHERE email = ?",
        [email],
        (err, result) => {

            if (err) {
                return res.status(500).send(err);
            }

            if (result.length === 0) {
                return res.status(404).send("User not found");
            }

            const user = result[0];

            bcrypt.compare(password, user.password, (err, isMatch) => {

                if (err) {
                    return res.status(500).send(err);
                }

                if (!isMatch) {
                    return res.status(401).send("Invalid credentials");
                }

                // CREATE TOKEN
                const token = jwt.sign(
                    { id: user.id },
                    SECRET_KEY,
                    { expiresIn: "1h" }
                );

                // SEND USER DATA + TOKEN
                res.json({
                    message: "Login successful",
                    token: token,
                    user: {
                        id: user.id,
                        name: user.name,
                        email: user.email,
                        role: user.role
                    }
                });

            });
        }
    );
};