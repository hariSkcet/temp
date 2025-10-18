const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')

const router  = require('./routers/leaveRoutes')

const port =8081
const str="mongodb+srv://727723euee040_db_user:passdrow@cluster0.7mailes.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"
const app = express();

app.use(express.json())
app.use(router)
mongoose.connect(str).then(()=>(console.log("connected"))).catch((e)=>(console.log(e)))
app.listen(port,'0.0.0.0',()=>{
    console.log(`listining to ${port}`)
})
