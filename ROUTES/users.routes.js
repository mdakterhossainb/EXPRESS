// const express = require("express");

const {getAllUser, createUser} = require("../controllers/users.controller");

// const router = express.Router();
const router = require("express").Router();
router.get("/", getAllUser);
router.post("/", createUser);
// router.get("/login", (req, res) => {
//     res.send("Hello World! this is logins");
// });
// router.get("/logout", (req, res) => {
//     res.send("<h1>Hello World! this is out</h1>");
// });

module.exports = router;
