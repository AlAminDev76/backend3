const express = require("express")
const app =express()
const mongoose = require("mongoose")
const { authController} = require("./controller/authController")
const User = require("./models/authModel")

app.use(express.json())

mongoose.connect('mongodb+srv://alamin1234:7geJF_BdK38Zg7t@cluster0.jbyim8o.mongodb.net/testdb?appName=Cluster0').then
(()=>{
    console.log(' Database connected')
})
app.post('/registration',authController)

app.get('/userlist',async(req,res)=>{
      let user = await User.find({})
      res.send(user)
})






app.listen(5000,()=>{
    console.log("server running")
})
