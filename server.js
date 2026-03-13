const express = require('express');
const mongoose = require('mongoose');
const path = require('path');

const app = express();
app.use(express.json());

// Serve the HTML file
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// MongoDB Connection (Notice the hostname is 'mongodb', not 'localhost')
const mongoUrl = process.env.MONGO_URL || "mongodb://admin:password@mongodb:27017/taskdb?authSource=admin";

mongoose.connect(mongoUrl)
    .then(() => console.log("Connected to MongoDB!"))
    .catch(err => console.log("Mongo Connection Error:", err));

const Task = mongoose.model('Task', { name: String });

app.get('/tasks', async (req, res) => {
    const tasks = await Task.find();
    res.json(tasks);
});

app.post('/tasks', async (req, res) => {
    const newTask = new Task({ name: req.body.name });
    await newTask.save();
    res.status(201).send(newTask);
});

app.listen(3000, '0.0.0.0', () => console.log("Server running on port 3000"));
