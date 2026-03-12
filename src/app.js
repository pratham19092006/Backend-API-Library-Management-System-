const express = require("express");
const app = express();
const bookRoutes = require("./routes/bookRoutes");
const { errorHandler } = require("./middleware/errorMiddleware");
const dotenv = require("dotenv");
const connectDB = require("./config/db.js");

dotenv.config();

const PORT = process.env.PORT;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});

app.use(express.json());
app.get("/", (req, res) => {
  res.status(200).json({ message: "Library Management API is running" });
});

app.use("/books", bookRoutes);

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.use(errorHandler);

module.exports = app;
