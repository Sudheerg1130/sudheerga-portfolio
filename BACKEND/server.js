const express = require("express");
const cors = require("cors");

const db = require("./db");

const app = express();

app.use(cors());

app.use(express.json());


// HOME ROUTE

app.get("/", (req, res) => {

    res.send("Portfolio Backend Running");

});


// PROJECTS ROUTE

app.get("/projects", (req, res) => {

    const sql = "SELECT * FROM projects";

    db.query(sql, (err, result) => {

        if(err) {

            console.log(err);

            res.status(500).send("Database Error");

        }
        else {

            res.json(result);

        }

    });

});


app.listen(3000, () => {

    console.log("Server running on port 3000");

});