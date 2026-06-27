const express = require("express");

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const arr = [];
let count = 0;

app.get("/", (req, res) => {
    res.send({"data" : arr});
})

app.post("/create", (req, res) => {

    const {introducton} = req.body;

    
    res.send({arr});
})

app.listen(3000, () => {
    console.log("Server running on port 3000")
})