// const express = require("express");
// const app = express();
// const port = 3000;
// const bodyParser = require("body-parser");
// // ssssssssss

// // parse application/x-www-form-urlencoded
// app.use(bodyParser.urlencoded({extended: false}));

// // parse application/json
// app.use(bodyParser.json());

// // app.use(function (req, res) {
// //     res.setHeader("Content-Type", "text/plain");
// //     res.write("you posted:\n");
// //     res.end(JSON.stringify(req.body, null, 2));
// // });
// // sssssssssseeeeeeeeeeeeeeeeeeeee
// app.get("/register", (req, res) => {
//     res.sendFile(__dirname + "/index.html");
// });
// app.post("/register", (req, res) => {
//     res.send("this is form from post method");
//     // const name = req.body.name;
//     // const age = req.body.age;
//     // const id = req.body.id;
//     //  const {id, name, age} = req.body;
//     // res.send(`student id is: ${id}  student name is: ${name} student age is : ${age}`);
// });
// // app.get("/userid/:id/username/:name/userage/:age", (req, res) => {
// // const id = req.query.id;
// // const name = req.query.name;
// // const age = req.query.age;
// // const id = req.params.id;
// // const name = req.params.name;
// // const age = req.params.age;
// // const {id, name, age} = req.query;
// //     const {id, name, age} = req.params;
// //     res.send(`student id is: ${id}  student name is: ${name} student age sss: ${age}`);
// // });

// app.listen(port, () => {
//     console.log(`Example app listening on port http://localhost:${port}`);
// });
