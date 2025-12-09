const express = require('express');
const mongoose = require('mongoose');
const Task = require('./models/task');   // import task model
const cors = require('cors');
require('dotenv').config();
const PORT = process.env.PORT || 3000;

const app = express();
mongoose.connect(process.env.MONGODB_URI);

app.use(cors());
app.use(express.json());

// CREATE Task
app.post('/insert', async (req, res) => {
    const taskName = req.body.taskName;
    const completed = req.body.completed || false;

    const task = new Task({ taskName: taskName, completed: completed });

    try {
        await task.save();
        res.status(201).send('Task inserted');
    } catch (err) {
        console.log(err);
        res.status(500).send('Error inserting task');
    }
});

// READ Tasks
app.get('/read', async (req, res) => {
    try {
        const tasks = await Task.find({});
        res.status(200).json(tasks);
    } catch (err) {
        console.log(err);
        res.status(500).send('Error reading tasks');
    }
});

// UPDATE Task
app.put('/update', async (req, res) => {
    const newTaskName = req.body.newTaskName;
    const completed = req.body.completed;
    const id = req.body.id;

    try {
        await Task.findByIdAndUpdate(id, {
            taskName: newTaskName,
            completed: completed
        });

        res.status(200).send('Task updated');
    } catch (err) {
        console.log(err);
        res.status(500).send('Error updating task');
    }
});

// DELETE Task
app.delete('/delete/:id', async (req, res) => {
    const id = req.params.id;

    try {
        await Task.findByIdAndDelete(id);
        res.status(200).send('Task deleted');
    } catch (err) {
        console.log(err);
        res.status(500).send('Error deleting task');
    }
});

app.listen(PORT, () => {
    console.log(`Todo Server is running on port ${PORT}`);
});
