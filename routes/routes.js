const express = require("express");
const route = express.Router();
const { getAllUsers, getUserById, createUser, updateUserById, deleteUserById } = require("../Controlller/UserControler");

//route.patch('/:id',updateUserById);
route.get('/', getAllUsers);
route.get('/:id', getUserById);
route.post('/', createUser);
route.put('/:id', updateUserById);
route.delete('/:id', deleteUserById);

module.exports = route;
