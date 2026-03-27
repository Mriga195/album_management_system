const express = require("express");
const globalErrorHandler = require("./controller/errorController");
const authRoutes = require("./routes/authRoute");
const userRoutes = require("./routes/userRoute");
const albumRoutes = require("./routes/albumRoute");
const songRoutes = require("./routes/songRoute");
const app = express();

app.use(express.json());

app.use("/api", authRoutes);
app.use("/api/albums", albumRoutes);
app.use("/api/songs", songRoutes);
app.use("/api/users", userRoutes);

app.use(globalErrorHandler);
module.exports = app;
