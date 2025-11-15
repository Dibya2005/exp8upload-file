const express = require("express");
const multer = require("multer");
const path = require("path");
const db = require("./db");

const app = express();
app.set("view engine", "ejs");

// Static folder
app.use("/uploads", express.static("uploads"));

// Multer Storage
const storage = multer.diskStorage({
    destination: "uploads/",
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({
    storage: storage
});

// Show upload form
app.get("/", (req, res) => {
    res.render("upload");
});

// Handle file upload
app.post("/upload", upload.single("file"), (req, res) => {
    if (!req.file) return res.send("No file selected!");

    const filename = req.file.filename;

    const sql = "INSERT INTO uploads (filename) VALUES (?)";

    db.query(sql, [filename], (err, result) => {
        if (err) throw err;

        res.send(`
            <h2>Upload Successful!</h2>
            <p>Stored as: <b>${filename}</b></p>
            <p><a href="/">Upload another file</a></p>
        `);
    });
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
