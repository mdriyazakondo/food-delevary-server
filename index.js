const express = require("express");
const cors = require("express");
const dotenv = require("dotenv");
dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("server is running");
});

// port listen
const port = process.env.PORT || 5000;
app.listen(port, () => {
  console.log(`server is running port: ${port}`);
});
