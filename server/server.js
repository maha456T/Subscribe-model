const clientRoutes = require("./routes/clientRoutes");
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();


connectDB();

app.use(cors());
app.use(express.json());
app.use("/api/clients", clientRoutes);

app.get("/", (req, res) => {
    res.send("KineticAge Backend Running...");
});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});