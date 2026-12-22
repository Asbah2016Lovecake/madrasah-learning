require("dotenv").config();

const bcrypt = require("bcrypt");
const readline = require("readline");
const pool = require("./db");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter your new admin password: ", async (password) => {
    try {
        if (password.length < 8) {
            throw new Error("Password must be at least 8 characters.");
        }

        const hash = await bcrypt.hash(password, 12);

        await pool.query(
            `UPDATE users
             SET password_hash = $1
             WHERE id = 7 AND role = 'admin'`,
            [hash]
        );

        console.log("Admin password reset successfully!");

    } catch (error) {
        console.error(error.message);
    } finally {
        rl.close();
        await pool.end();
    }
});