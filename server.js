import express from "express";

const app = express();

// Test route
app.get("/", (req, res) => {
res.send("AI Photo + Video Enhancer Backend Running 🚀");
});

// Server start
app.listen(5000, () => {
console.log("Server Started on Port 5000");
});
