const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

// Signup (Register new user)
router.post('/', userController.createUser);

// Login
router.post('/login', userController.loginUser);

// Other routes
router.get('/', userController.getAllUsers);
router.get('/:id', userController.getUserById);
router.put('/:id', userController.updateUser);
router.delete('/:id', userController.deleteUser);

module.exports = router;
