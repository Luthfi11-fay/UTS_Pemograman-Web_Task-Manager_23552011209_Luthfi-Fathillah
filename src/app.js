const express    = require('express');
const app        = express();
const logger     = require('./middleware/logger');
const tasksRoute = require('./routes/tasks');

app.use(express.json());

app.use(logger);

app.use('/tasks', tasksRoute);

app.get('/', (req, res) => {
  res.json({ pesan: 'Task Manager API berjalan!' });
});

module.exports = app;
