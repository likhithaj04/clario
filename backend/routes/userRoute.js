import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'
import prisma from '../config/dbConfig.js'
import { Router } from "express";
import verifyToken from '../Middleware/verifytoken.js';

const router = Router()

router.post("/signup", async (req, res) => {

    const { username, email, password } = req.body;
    console.log(username, email, password);

    try {
        if (!username || !email || !password) {
            return res.json({ status: 400, message: "Field missing" })
        }

        const existingUser = await prisma.user.findUnique({
            where: { email }
        })

        console.log(existingUser);

        if (existingUser) {
            console.log("user exists");

            return res.json({ status: 400, message: "already exists" })
        }

        const hashedPassword = await bcrypt.hash(password, 10)
        console.log(hashedPassword);

        const users = await prisma.user.create({
            data: {
                username: username,
                email: email,
                password: hashedPassword
            }
        })
        // console.log(users);

        const token = jwt.sign({ id: users.id }, process.env.JWT_SECRET, { expiresIn: '7d' })

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'development',
            sameSite: process.env.NODE_ENV === 'development' ? 'none' : 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000
        });
        res.json({ status: 200, message: "successfully registered" })
    }
    catch (error) {
        res.json({ success: false, message: error.message })

    }
})


router.post("/login", async (req, res) => {
    const { identifier, password } = req.body
    try {

        if (!identifier || !password) {
            return res.json({ status: 400, message: "Field missing" })
        }

        console.log(identifier);
        

        const users = await prisma.user.findFirst({
            where: {
                OR: [
                    { username: identifier },
                    { email: identifier}
                ]
            }
        })
        

        if(!users)  {

            console.log("no user found");
            
            return res.json({ status: 400, message: " not found" })
        }
        
            const isMatch=await bcrypt.compare(password,users.password)

            if(!isMatch)  return res.json({ status: 400, message: "Inavlid passowrd" })

 const token = jwt.sign({ id: users.id }, process.env.JWT_SECRET, { expiresIn: '7d' })

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'development',
            sameSite: process.env.NODE_ENV === 'development' ? 'none' : 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000
        });
        res.json({ status: 200, message: "LoggedIn successfully " })
    

    }
    catch (error) {
        res.json({ success: false, message: error.message })

    }
})

export default router;