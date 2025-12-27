const express = require('express');
const fs = require('fs');
const app = express();
app.get('/', (req, res) => {
    res.send("İşçilər serverinə xoş gəlmisiniz");
});
app.get('/employees', (req, res) => {
    fs.readFile('employees.json', 'utf8', (err, data) => {
        if (err) {
            res.send("Məlumat oxunarkən xəta baş verdi");
        } else {
            res.json(JSON.parse(data));
        }
    });
});
app.listen(3000, () => {
    console.log("Server calisir.");
});
