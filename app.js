const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const usersRouter = require("./ROUTES/users.routes");

const app = express();
app.use(cors());
app.use(bodyParser.urlencoded({extended: true}));
app.use(bodyParser.json());
app.use("/users", usersRouter);

app.get("/", (req, res) => {
    res.sendFile(__dirname + "/views/index.html");
});

// rout error
app.use("/", (req, res, next) => {
    res.status(404).json({message: "status 404 not found it is invalid"});
});
// server error
app.use("/", (err, req, res, next) => {
    res.status(500).json({message: "wreeeeeeee 404 not found it is invalid"});
});
module.exports = app;
