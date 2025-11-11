const express = require('express');
const router = express.Router();
const { 
  getAllTasks, 
  createTask, 
  getTask, 
  updateTask, 
  deleteTask 
} = require('../controllers/tasks');

// Routes for all tasks
router.route('/').get(getAllTasks).post(createTask);

// Routes for single task by ID
router.route('/:id').get(getTask).patch(updateTask).delete(deleteTask);

module.exports = router;


