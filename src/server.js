require("dotenv").config();

const express = require("express");
const path = require("path");
const CongfigViewEngine = require("./config/viewEngine");
const webRoutes = require("./routes/web");
const app = express();
const port = process.env.PORT || 8081;

// config view
// app.set("views", "./views/");
CongfigViewEngine(app);

// khai bao su dung routes
app.use('/',webRoutes)


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
