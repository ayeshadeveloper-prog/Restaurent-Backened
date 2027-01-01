require('dotenv').config()
const express = require('express')
const app = express()
const dns = require("node:dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);
const dbConnection = require('./config/db_connection')
const student_router = require('./routes/student_routes')
const authRouter = require('./routes/auth_routes')
const userRouter = require('./routes/user_routes')
const productRouter = require('./routes/product_routes')
const categoryRouter = require('./routes/category_routes')

const cors = require('cors')



const PORT = 4000 || 8000

app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true, limit: '10mb' }))

dbConnection()

// fixing core error
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

app.use('/students', student_router)
app.use('/auth', authRouter)
app.use('/users', userRouter)
app.use('/products', productRouter)
app.use('/categories', categoryRouter)




app.get('/', (req, res) => {
    res.json({
        message: "Server is up and running!"
    })
})

app.listen(PORT, () => {
    console.log("Server is running at port ", PORT)
})