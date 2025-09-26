const express = require('express')
require('dotenv').config()
var morgan = require('morgan')
const newsRoutes = require('./routes/news')
const userRoutes = require('./routes/user')
const mogoose = require('mongoose')
const cors = require('cors')
const cookieParser = require('cookie-parser')
const AuthMiddleware = require('./middleware/AuthMiddleware')

const app = express()

const mongoURL = "mongodb+srv://myo-new-media:myo-new-media123@new-media.hc6o6ak.mongodb.net/?retryWrites=true&w=majority&appName=new-media"

app.use(morgan('dev'));
app.use(express.json()) //to get postman body data
app.use(express.urlencoded({ extended: true }))
app.use(cors({
    origin : "http://localhost:5173", 
    credentials : true
}))
app.use(cookieParser())

mogoose.connect(mongoURL)
    .then(() => {
        console.log("Connected")
        app.listen(process.env.PORT, () => {
            console.log("App is running on port 3000");
        })
    }).catch(e => {
        console.log(e);
    })

app.get('/', (req, res) => {
    return res.json({ message: "Hello mern stack" })
})

// app.get('/set-cookies', (req,res) => {
//     //res.setHeader("Set-Cookie","message=cookie set data")
//     //res.cookie('code-lab','cookie data from code lab')
//     res.cookie('token-lab','adkna2342adf324na',{httpOnly:true})
//     return res.send("Cookies set success")
// })

// app.get('/get-cookies', (req,res) => {
//     let data = req.cookies
//     return res.json({data})
    
// })

app.use('/api/news', AuthMiddleware, newsRoutes)
app.use('/api/users', userRoutes)

