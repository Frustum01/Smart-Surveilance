const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();
const alertRoutes=require("./routes/alertRoutes");

const app = express();
app.use(express.json());

app.use("/api/alerts", alertRoutes);


app.get("/", (req, res) => {
  res.send("Server is running");
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log(" MongoDB connected"))
  .catch(err => console.error(" MongoDB error:", err));

app.listen(8000, () => {
  console.log("Server running on port 8000");
});
