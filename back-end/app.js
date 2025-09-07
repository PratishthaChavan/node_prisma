import express from "express"
import dotenv from "dotenv"
import prisma from "./prisma_client.js"

const app = express()
const port = 3000
app.use(express.json())
app.get("/",(req,res) => {
    res.send("hello")
})

app.post("/adduser",async(req,res) => {
    try {
        const {title,description} = req.body
        const user = await prisma.users.create({
            data:{
                title,
                description
            }
        })
        res.json({"msg": "The data is inserted"})
    } catch (error) {
        res.json({"err": error.message})
    }
})
app.listen(port,() => {
    console.log("The server is connected")
})