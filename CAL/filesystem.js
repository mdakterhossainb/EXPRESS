// const express = require("express");
// const app = express();
// const port = 3000;

// app.get("/", (req, res) => {
//     res.send("Hello World!");
// });

// app.listen(port, () => {
//     console.log(`Example app listening on port http://localhost:${port}`);
// });

//read synchronous file
// const fs = require("fs");
// const data = fs.readFileSync("file1.txt", "utf8");
// console.log(data);
//read asynchronous file
// fs.readFile("file1.txt", "utf8", (err, data) => {
//     if (err) throw err;
//     console.log(data);
// });
//write synchronous file

// fs.writeFileSync("file4.txt", "this is second 222222 file");
// write asynchronous file
// fs.writeFile("file7.txt", "this is 22222 second  file", (err) => {
//     if (err) throw err;
//     console.log("after read");
// });
// appendFile  asynchronous file
// fs.appendFile("file2.txt", "\n this is appendFile file2 ------>", (err) => {
//     if (err) throw err;
//     console.log("file writen ssssss");
// });
// deleteting File  synchronous file
// fs.unlinkSync("FILESYSTEM/file1.txt");
// fs.unlinkSync("file3.txt");
// deleteting File  asynchronous file

// fs.unlink("file4.txt", (err) => {
//     if (err) throw err;
//     console.log("file deleted ssssss");
// });

// renaming File  synchronous file
// fs.renameSync("file.txt", "mern1.txt");
// fs.renameSync("file2.txt", "mern2.txt");
// fs.renameSync("file3.txt", "mer3.txt");
// fs.renameSync("file4.txt", "mer4.txt");
// renaming File  asynchronous file

// fs.rename("file708.txt", "file404", (err) => {
//     if (err) throw err;
//     console.log("file deleted ssssss");
// });
//  File checking  asynchronous file
// fs.access("file7.txt", fs.constants.F_OK, (err) => {
//     console.log(err ? "file doesn't exists" : "file exists");
// });
// console.log("before read");
//read asynchronous file ??????????? without link
// const http = require("http");
// const server = http.createServer(function (req, res) {
//     if ((req.url = "/")) {
//         fs.readFile("a.html", function (error, data) {
//             res.writeHead(200, {"content-type": "text/html"});
//             res.write(data);
//             res.end();
//         });
//     }
// });

// server.listen(4040);
// console.log("server run success");
//read synchronous file ??????????? without link
// const http = require("http");
// const server = http.createServer(function (req, res) {
//     if ((req.url = "/")) {
//         const mydata = fs.readFileSync("a.html");
//         res.writeHead(200, {"content-type": "text/html"});
//         res.write(mydata);
//         res.end();
//     }
// });

// server.listen(5050);
// console.log("server run success");
// from w3 schools
// const http = require("http");
// const server = http.createServer((req, res) => {
//     res.writeHead(200, {"content-type": "text/html"});
//     res.end("this is create server");
// });
// server.listen(5050, () => {
//     console.log("server run success");
// });

// eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee
// const app = require("./app");
// const port = 3000;

// app.get("/", (req, res) => {
//     res.send("Hello World!");
// });

// app.listen(port, () => {
//     console.log(`Example app listening on port ${port}`);
// });
