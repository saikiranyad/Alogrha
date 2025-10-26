const express = require("express");

const authmiddleware = require("../middleware/authmiddleware.js");
const { register, login, getme, logout } = require("../controllers/usercontroller.js");

const userrouter = express.Router();

userrouter.post("/register", register);
userrouter.post("/login", login);
userrouter.get("/getme", authmiddleware, getme);
userrouter.post("/logout", logout);

module.exports = userrouter;
