const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const {
  getTasks,
  createTask,
  updateTask,
  deleteTask
} = require('../controllers/taskController');

// All task routes require JWT authentication
router.use(authMiddleware);

// Route: GET /api/tasks — Get user tasks
router.get('/', getTasks);

// Route: POST /api/tasks — Create a task
router.post('/', createTask);

// Route: PUT /api/tasks/:id — Update a task (edit or toggle status)
router.put('/:id', updateTask);

// Route: DELETE /api/tasks/:id — Delete a task
router.delete('/:id', deleteTask);

module.exports = router;
