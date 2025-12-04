const express = require("express");
const {vaoTrangChu , functionTest} = require("../controllers/HomeController");
const Router = express.Router();

Router.get("/", vaoTrangChu );
Router.get("/test", functionTest);

module.exports = Router;
