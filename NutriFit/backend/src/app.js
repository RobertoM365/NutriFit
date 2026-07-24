const express = require("express");
const cors = require("cors");
require("dotenv").config();

const appointmentsRoutes = require("./routes/appointments.routes");

const app = express();

app.use(cors({ origin: "http://localhost:5173" })); // origen de tu Vite dev server
app.use(express.json());

app.use("/api/appointments", appointmentsRoutes);

module.exports = app;