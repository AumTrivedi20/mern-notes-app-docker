require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();
app.use(cors());
app.use(express.json());


connectDB();


// routes
app.use("/auth", require("./routes/authRoutes"));
app.use("/notes", require("./routes/noteRoutes"));

app.listen(5000, "0.0.0.0",() => { 
console.log("Server running on port 5000");
});
