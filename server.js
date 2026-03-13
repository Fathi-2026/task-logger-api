const express = require('express');
const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;
const MY_SECRET_KEY = process.env.API_KEY || "dev-key";

let tasks = [
    { id: 1, task: "Learn Docker CI/CD", status: "Completed" }
];

// Route to get tasks
app.get('/tasks', (req, res) => {
    res.json(tasks);
});

// Route to add a task (Protected by API_KEY)
app.post('/tasks', (req, res) => {
    const userKey = req.headers['x-api-key'];

    if (userKey !== MY_SECRET_KEY) {
        return res.status(401).json({ error: "Unauthorized: Invalid API Key" });
    }

    const newTask = {
        id: tasks.length + 1,
        task: req.body.task,
        status: "Pending"
    };
    tasks.push(newTask);
    res.status(201).json(newTask);
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Task API running on port ${PORT}`);
});
