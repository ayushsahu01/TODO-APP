const express= require("express");

const router= express.Router();
const {getTodos, createTodo, updateTodos, deleteTodos} = require("../controllers/todo.controller.js");
const {validateTodo} = require("../middleware/validateTodo.middleware.js")
router.get("/", getTodos)
router.post("/", validateTodo, createTodo)
router.patch("/", updateTodos)
router.delete("/", deleteTodos)
module.exports= router;