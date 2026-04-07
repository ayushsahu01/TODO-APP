const express= require("express");
const router= express.Router();

const {getTodos, createTodo, updateTodos, deleteTodos} = require("../controllers/todo.controllers.js");
const {validateTodo} = require("../middlewares/validateTodo.middleware.js")
const auth =require("../middlewares/auth.middleware.js")

router.get("/", getTodos)
router.post("/",auth, validateTodo, createTodo)
router.patch("/",auth, updateTodos)
router.delete("/",auth,  deleteTodos)
module.exports= router;