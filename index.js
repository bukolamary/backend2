//RESTFULL APPLICATION- REST - representational state transfer
// create - post
// read - get
// update -put/patch
// delete - delete
// kSAa9KIHUuzWUXL1
// mongodb+srv://bukolamary20_db_user:kSAa9KIHUuzWUXL1@cluster0.s5pqiwv.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
const express = require('express');
const app = express();
const mongoose = require('mongoose');
const StudentRoutes = require('./routes/StudentRoutes');
const PORT = 5000;

app.use(express.json());

// MongoDB connection
mongoose
  .connect("mongodb+srv://bukolamary20_db_user:kSAa9KIHUuzWUXL1@cluster0.s5pqiwv.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0", {})
  .then(() => console.log("Connected to MongoDB"))
  .catch((error) => {
    console.log("Mongo Error", error);
  });

// ✅ FIXED: added missing slash
app.use("/api/students", StudentRoutes);



app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`)
})














































































// onst { create } = require("domain");
// const { read } = require("fs");


//request => fronted => backend => response => api => frontend => user

// const http = require('http')
// const server = http.createServer((req, res) => {
//     res.setHeader("Contet-Type", "text/plain")
//     if (req.url === "/") {
//         res.end("welcome to Homepage")
//     } 
//     else if (req.url === "/about") {
//         res.end("this is the about page")
//     }
//     else if(req.url === '/api/user') {
//         res.setHeader("content type", "application/json") 
//             const user =
//             {
//                 name: "Bukola",
//                 course: "Node.JS",
//                 level: "Beginner"
//             }
//             res.end(JSON.stringify(user))

//     }
//     else {
//         res.statusCode = 404
//         res.end('page not found')
//     }
// })

// let port = 5000
// server.listen(5000, () => {
//     console.log(`server is running on port ${port}`)
// })