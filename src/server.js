require("dotenv").config();

const express = require("express");
const path = require("path");
const CongfigViewEngine = require("./config/viewEngine");
const webRoutes = require("./routes/web");
const connection = require("./config/database");

const { connect } = require("http2");
const app = express();
const port = process.env.PORT || 8081;

const { log } = require("console");
// config view
// app.set("views", "./views/");
CongfigViewEngine(app);

// khai bao su dung routes
app.use("/", webRoutes);

// test connect db

// connection.query("select * from users", function (err, results, fields) {
//   console.log("ressults= ", results); // results contains rows returned by server

// });

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
