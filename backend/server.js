const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

// Middleware
app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());

// Welcome route
app.get("/", (req, res) => {
    res.send("Madrasah Learning API is running!");
});

// Health check
app.get("/api/health", (req, res) => {
    res.json({
        status: "healthy",
        message: "Backend is working!"
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});