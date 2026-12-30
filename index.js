const express = require('express');
const fs = require('fs');
const mongoose = require('mongoose');
const app = express();

// Middleware to read form data and JSON
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Import MongoDB functions from Week4Lab.js (Capital L!)
const {
    insertOne,
    insertMany,
    findAll,
    findFemalesOver30,
    countDocuments,
    deleteManyPersons,
    updateManyPersons
} = require('./Week4Lab');

// ---- MongoDB Connection ----
// Local MongoDB:
const MONGO_URI = 'mongodb://localhost:27017/Employee';

// If using MongoDB Atlas instead, comment the line above and uncomment below with your real credentials:
// const MONGO_URI = 'mongodb+srv://YOUR_USER:YOUR_PASS@cluster0.tqdie1c.mongodb.net/Employee';

mongoose.connect(MONGO_URI)
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.log('MongoDB connection error:', err));

// ---- Exercise 1 & 2: Basic Routes ----
app.get('/', (req, res) => {
    res.send('Hello! This is my first Express application.');
});

app.get('/about', (req, res) => {
    res.send('This is a basic Express application');
});

app.get('/users/:userId/books/:bookId', (req, res) => {
    res.send(req.params);
});

// ---- Exercise 3: JSON File Routes ----
app.get('/GetStudents', (req, res) => {
    fs.readFile(__dirname + '/Students.json', 'utf8', (err, data) => {
        if (err) {
            return res.status(500).json({
                status: false,
                statusCode: 500,
                message: 'Error reading Students.json'
            });
        }
        res.status(200).json({
            status: true,
            statusCode: 200,
            requestedAt: new Date().toISOString(),
            requestUrl: req.originalUrl,
            requestMethod: req.method,
            studentData: JSON.parse(data)
        });
    });
});

app.get('/GetStudent/:id', (req, res) => {
    fs.readFile(__dirname + '/Students.json', 'utf8', (err, data) => {
        if (err) {
            return res.status(500).json({
                status: false,
                statusCode: 500,
                message: 'Error reading Students.json'
            });
        }
        const students = JSON.parse(data);
        const student = students['Student' + req.params.id];

        if (student) {
            res.status(200).json(student);
        } else {
            res.status(404).json({
                status: false,
                statusCode: 404,
                message: 'Student Not Found',
                requestedAt: new Date().toISOString(),
                requestUrl: req.originalUrl,
                requestMethod: req.method
            });
        }
    });
});

// ---- StudentInfo Form Routes ----
app.get('/studentinfo', (req, res) => {
    res.sendFile('StudentInfo.html', { root: __dirname });
});

app.post('/submit-data', (req, res) => {
    const name = req.body.firstName + ' ' + req.body.lastName;
    const age = req.body.myAge;
    const Gender = ' Gender: ' + req.body.gender;
    const qual = 'Qualification: ' + req.body.Qual;

    res.send({
        status: true,
        message: 'Form Details',
        data: {
            name: name,
            age: age,
            gender: Gender,
            qualification: qual
        }
    });
});

//  PersonForm + MongoDB Routes (Capital F in PersonForm.html!) 
app.get('/Showform', (req, res) => {
    res.sendFile('PersonForm.html', { root: __dirname });
});

app.post('/insertOne', async (req, res) => {
    try {
        const result = await insertOne(
            req.body.name,
            req.body.age,
            req.body.gender,
            req.body.salary
        );
        res.status(201).json({
            status: true,
            message: 'Person inserted successfully',
            data: result
        });
    } catch (err) {
        res.status(500).json({
            status: false,
            message: err.message
        });
    }
});

app.get('/persons', async (req, res) => {
    try {
        const result = await findAll();
        res.json(result);
    } catch (err) {
        res.status(500).json(err);
    }
});

// ---- Portfolio Activity Endpoints ----
app.post('/insertMany', async (req, res) => {
    try {
        const result = await insertMany(req.body);
        res.status(201).json({
            status: true,
            message: 'Multiple records inserted',
            data: result
        });
    } catch (err) {
        res.status(500).json(err);
    }
});

app.get('/femalesOver30', async (req, res) => {
    try {
        const result = await findFemalesOver30();
        res.status(200).json({
            status: true,
            count: result.length,
            data: result
        });
    } catch (err) {
        res.status(500).json(err);
    }
});

app.get('/count', async (req, res) => {
    try {
        const count = await countDocuments();
        res.status(200).json({
            status: true,
            totalDocuments: count
        });
    } catch (err) {
        res.status(500).json(err);
    }
});

app.put('/updateMany', async (req, res) => {
    try {
        const result = await updateManyPersons(req.body.filter, req.body.update);
        res.status(200).json({
            status: true,
            message: 'Records updated',
            data: result
        });
    } catch (err) {
        res.status(500).json(err);
    }
});

app.delete('/deleteMany', async (req, res) => {
    try {
        const result = await deleteManyPersons(req.body.condition);
        res.status(200).json({
            status: true,
            message: 'Records deleted',
            data: result
        });
    } catch (err) {
        res.status(500).json(err);
    }
});

// ---- Start Server ----
const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});