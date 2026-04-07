const express = require("express")
const cookieParser = require('cookie-parser')
const expressSession = require('express-session')


const app = express();

app.use(express.json());

app.use(cookieParser());

app.get("/set-cookies", (req,res) =>{
    res.cookie("name","user-1");
    res.send("Cookie set");
})

app.get("/get-cookie",(req,res)=>{
    res.json(req.cookies);
})

app.use(expressSession({
    secret: "my-secret-key",
    resave: false,
    saveUninitialized: true
}))

app.post("/login",(req,res)=>{
    const {username} = req.body
    req.session.user = username
    res.send("User Logged In")
})

app.get("/profile",(req,res)=>{
    if(!req.session.user){
        return res.status(401).send("User Not logged in");
    }
    res.send(`Welcome ${req.session.user}`)
})


app.get("/logout",(req,res)=>{
    req.session.destroy();
    return res.send("Logged Out")
})
const todoRoutes= require('./routes/todo.routes.js')

const auth = require('./middlewares/auth.middleware.js')
const showlog = require('./middlewares/log.middleware.js')
app.use(showlog)
app.use("/api/todos",todoRoutes)

module.exports = app;