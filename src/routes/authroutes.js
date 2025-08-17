import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import prisma from "../prismaClient.js";

const router = express.Router()

router.post('/register', async(req, res) => { //async because now our database is an enitity of its own and comm between server and db is a async process 
    const {username, password} = req.body

    //encrypt pass
    const hashedPassword = bcrypt.hashSync(password, 8)

    //since we'll split the db and backend later on using a try catch is good practice in case there is some communitation error
    //save new user and hash pass in db
    try{
        const user = await prisma.user.create({
            data: {
                username,
                password: hashedPassword
            }
        })

        const defaultTodo = `Add your first todo!`
        await prisma.todo.create({
            data:{
                task: defaultTodo,
                userId: user.id
            }
        })
        
        //create a token
        const token = jwt.sign({id: user.id}, process.env.JWT_SECRET, {expiresIn: '24h'})
        res.json({token}) //key value of token
    } catch(err){
        console.log(err.message)
        res.sendStatus(503)//server broke down
    }
    //console.log(hashedPassword)
    //console.log(username, password)
    //res.sendStatus(201)
})

router.post('/login', async(req, res) => {
    const {username, password} = req.body

    try{
        const user = await prisma.user.findUnique({
            where:{
                username: username
            }
        })

        if (!user) {return res.status(404).send({messagge: "User not found!"})}
        
        const passwordIsValid = bcrypt.compareSync(password, user.password)
        if (!passwordIsValid) {return res.status(401).send({message: "Invalid password"})}
        
        //after here we have  a successful auth
        console.log(user)
        const token = jwt.sign({id: user.id}, process.env.JWT_SECRET, {expiresIn: '24h'})
        res.json({token}) 
    }catch(err){
        console.log(err.message)
        res.sendStatus(503)
    }
})

export default router