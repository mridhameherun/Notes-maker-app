const express = require('express');
const Path = require('path');
const fs = require('node:fs');
const app = express();

app.set("view engine", "ejs");

app.use(express.json());
app.use(express.urlencoded({
    extended: true
}));

app.use(express.static(Path.join(__dirname, "public")));

app.get('/', (req, res) => {
    fs.readdir(`./files`, (err, files) => {
        res.render("index", {files: files}); // looks for ./views/index.ejs
    });
});

app.get("/files/:file", (req, res) => {
    fs.readFile(`./files/${req.params.file}`, "utf-8", (err, filedata) => {
        res.render("view", {file: req.params.file, description: filedata});
    });
});

app.post('/add', (req, res) => {
    const note = req.body.title;
    const description = req.body.note;
    fs.writeFile(`./files/${note}.txt`, description, (err) => {
        if (err) {
          console.log(err);
        }
    });
    res.redirect("/");
});

app.listen(3000, () => {
    console.log("listening on port http://localhost:3000");
});