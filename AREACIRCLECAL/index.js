// const express = require("express");
// var bodyParser = require("body-parser");

// const app = express();
// const port = 3000;
// app.use(bodyParser.urlencoded({extended: false}));

// // parse application/json
// app.use(bodyParser.json());
// app.get("/", (req, res) => {
//     res.sendFile(__dirname + "/index.html");
// });
// app.get("/circle", (req, res) => {
//     res.sendFile(__dirname + "/circle.html");
// });
// app.get("/triangle", (req, res) => {
//     res.sendFile(__dirname + "/triangle.html");
// });
// app.post("/triangle", (req, res) => {
//     const height = req.body.height;
//     const base = req.body.base;
//     const area = 0.5 * base * height;
//     res.send(`<h1>Area of triangle is : ${area}</h1>`);
// });
// app.post("/circle", (req, res) => {
//     const radius = req.body.radius;

//     const circle = Math.PI * radius * radius;
//     res.send(`<h1>Area of triangle is : ${circle}</h1>`);
// });

// app.listen(port, () => {
//     console.log(`Example app listening on port http://localhost:${port}`);
// });
