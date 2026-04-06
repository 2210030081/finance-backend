const express = require('express');
const router = express.Router();
const {
  createUser,
  getUsers,
  updateUser,
} = require('../controllers/userController');

router.post('/users', createUser);
router.get('/users', getUsers);
router.put('/users/:id', updateUser);

module.exports = router;
