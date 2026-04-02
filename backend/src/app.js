const cookieParser = require("cookie-parser")
const session = require("express-session")
const express= require("express")
const app = express()

const todoRoutes = require("./routes/todo.routes")

app.use(express.json())
app.use(cookieParser())
app.use("/api/todos", todoRoutes)

app.get("/set-cookie", (req, res) =>{
    res.cookie("name", "Ayush");
    res.send("Cookie set");
})

app.use(session({
    secret: "mysecretkey",
    resave: false,
    saveUninitialized: true,
}))
app.get("/get-cookie", (req, res) => {
    res.json(req.cookies);
})

app.post("/login", (req, res)=>{
    const {username}= req.body;
    req.session.user= username;
    res.send("user loggedin")
})

app.get("/profile", (req,res)=>{
    if(!req.session.user){
        return res.status(401).send("User not logged in")
    }
    res.send(`Welcome ${req.session.user}`)
})

app.post("/logout", (req,res)=>{
    req.session.destroy()
    return res.send("Logged out")
})

module.exports= app;