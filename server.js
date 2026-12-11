const app=require('./app')
require('dotenv').config()
const connectdb=require('./config/db')

const startServer=()=>{
    connectdb(); 
    app.listen(process.env.port,()=>{
        console.log(`Server in running on the port ${process.env.port}`)
    })
}

startServer()