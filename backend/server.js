const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

//Middleware
app.use(cors());
app.use(express.json());

//Test route
app.get("/", (req, res) => {
    res.send("API is running...");
});

//Connect DB
mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("MONGO DB CONNECTED");
})
.catch((err) => {
    console.log("FULL ERROR:");
    console.log(err);
    console.log("MESSAGE:");
    console.log(err.message);
});
//Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

//ROUTES
const authRoutes = require("./routes/authRoutes");
const testRoutes = require("./routes/testRoutes");

app.use("/api/auth", authRoutes);
app.use("/api/test", testRoutes);