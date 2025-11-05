const express = require('express')
const socket = require('socket.io')
const http = require('http')
const {Chess} = require('chess.js')
const path = require('path')

const app = express()

app.set("view engine", 'ejs')
app.use(express.static(path.join(__dirname,'public')))

const server = require('http').createServer()
const io = require('socket.io')(server)

// const chess = new Chess()
// let player = {}
// let currPlayer = 'W'

io.on("connection",(uniquesocket)=>
{
  console.log("Connected")
})

app.get('/',(req,res)=>
{
  res.render("index")
})

app.listen(3000,()=>
{
  console.log("Server is running")
})
