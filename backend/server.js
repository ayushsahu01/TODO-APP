const app = require("./src/app")

const PORT = 7054;

const connectDB = require("./src/config/db")
connectDB()
app.listen(PORT, ()=>{
    console.log(`Server is running on port: ${PORT}`)
})