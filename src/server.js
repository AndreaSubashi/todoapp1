import express from 'express'//newer importing syntax
//module for new import syntax, commonjs for older import method
import path, {dirname} from 'path'
import { fileURLToPath } from 'url'
import authRoutes from './routes/authroutes.js' //names given here do not have to match the name we give to the router const
import todoRoutes from './routes/todoRoutes.js'
import authMiddleware from './middleware/authMiddleware.js'

const app = express()
const PORT = process.env.PORT || 5000 //first check if a port env var exists, port 5000 is a backup

//console.log('topi')//check --watch flag

//get file path from current module
const __filename = fileURLToPath(import.meta.url)
//get directory name from file path
const __dirname = dirname(__filename)


//Middleware
app.use(express.json())//expects json, and enables it to pass or interpret the info
//tells express the proper location of the public folder since without this it assumes the public folder is within src
//public is where we serve all of our assests from
app.use(express.static(path.join(__dirname, '../public')))

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'))//this way we find the html file, 1st dir name, then the folder and then the file inside
})

//Routes
app.use('/auth', authRoutes)
app.use('/todos',authMiddleware, todoRoutes) //middleware is thrown in front of all todoRoutes

app.listen(PORT, () =>{
    console.log(`Server started on port: ${PORT}`)
})