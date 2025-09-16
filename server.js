const mysql = require('mysql');
const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const port = 3000;

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root', 
    password: '', 
    database: 'qliuser' 
});

db.connect((err) => {
    if (err) {
        throw err;
    }
    console.log('MySQL Connected...');
});

app.use(bodyParser.json());



app.post('/src/components/Register', (req, res) => {
    const { username, password } = req.body;
    const sql = 'INSERT INTO user (Name, Date, Sex, Mail, Phonenumber, Address, Password) VALUES (?, ?, ?, ?, ?, ?, ?)';
    db.query(sql, [username, password], (err, result) => {
        if (err) {
            console.error('Error inserting data:', err);
            return res.status(500).send('Error inserting data');
        }
        console.log('User registered:', result);
        res.status(200).send('User registered successfully');
    });
});

app.post('/src/components/UserLogin', (req, res) => {
    const { username, password } = req.body;
    const sql = 'SELECT * FROM users WHERE Name = ? AND Mail = ? AND Password = ?';
    db.query(sql, [username, password], (err, result) => {
        if (err) {
            console.error('Error querying data:', err);
            return res.status(500).send('Error querying data');
        }
        if (result.length > 0) {
            res.status(200).send('Login successful');
        } else {
            res.status(401).send('Invalid credentials');
        }
    });
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
