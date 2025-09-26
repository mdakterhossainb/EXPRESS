require("dotenv").config();
const express = require("express");
const app = express();
const port = process.env.port || 3000;
// ssssssss
function logOriginalUrl(req, res, next) {
    console.log("Request URL:");
    req.currentTime = new Date(Date.now());
    next();
}

// function logMethod(req, res, next) {
//     console.log("Request Type:", req.method);
//     next();
// }

// const logStuff = [logOriginalUrl, logMethod];
// app.get("/user/:id", logStuff, (req, res, next) => {
//     res.send("User Info");
// });

// eeeeeeeeeeeeeeeee
app.use(logOriginalUrl);

app.get("/", (req, res) => {
    console.log("bismillah " + req.currentTime);
    res.send("Hello World!");
});
app.get("/about", (req, res) => {
    console.log("today time " + req.currentTime);
    res.send("this is about page");
});
app.use("/", (req, res) => {
    res.send("404 ! not found");
});
app.listen(port, () => {
    console.log(`Example app listening on port http://localhost:${port}`);
});
