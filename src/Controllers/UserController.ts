const User = require('../Models/Users')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

import type { NextFunction, Request, Response } from "express";

interface AuthenticatedUser {
  role: string
  id: string
}

interface AuthenticatedRequest extends Request {
  user: AuthenticatedUser;
  file: {
    path: string;
    secure_url: string;
  };
}

interface reqBody { name?: string, email?: string, password?: string, gender?: string, phone?: string, role?: string, HasAdminAccess?: boolean }


//create a user
exports.createUser = async (req: AuthenticatedRequest, res: Response) => {
    try {
        //request body
        const { name, email, password, gender, phone, role} = req.body as unknown as reqBody

        //check if all required fields are provided
        if (!name || !email || !password || !gender || !phone) {
            return res.status(400).json({ message: 'Please provide all required fields' })
        } 
        
        //email check
        const existingUser = await User.findOne({ email })
        if (existingUser) {
            return res.status(400).json({ message: 'Email already exists' })
        }

        //phone number check
        const existingPhone = await User.findOne({ phone })
        if (existingPhone) {
            return res.status(400).json({ message: 'Phone number already exists' })
        }

        //encrypt password
        const salt = await bcrypt.genSalt(12)
        const hashedPassword = await bcrypt.hash(req.body.password, salt)

        //create new user
        const user = new User({
            name,
            email,
            password: hashedPassword,
            gender,
            phone,
            role, // Default role is 'user' if not provided
            HasAdminAccess: req.body.HasAdminAccess || false // Default is false if not provided
        })

        await user.save()
        res.status(201).json({ message: 'User created successfully', user })
    } catch (error) {
        res.status(500).json({ message: 'Error creating user', error: (error as Error).message })
    }       

}


//login user
exports.loginUser = async (req: AuthenticatedRequest, res: Response) => {
    try {
        const { email, password } = req.body   

        //check if all required fields are provided
        if (!email || !password) {
            return res.status(400).json({ message: 'Please provide all required fields' })
        }

        //check if user exists
        const user = await User.findOne({ email })
        if (!user) {
            return res.status(404).json({ message: 'User not found' })
        }

        //check if password is correct
        const isPasswordValid = await bcrypt.compare(password, user.password)
        if (!isPasswordValid) {
            return res.status(401).json({ message: 'Invalid password' })
        }

        //generate a token (you can use JWT or any other method)
        //const token = generateToken(user) // Implement your token generation logic here

        const token = jwt.sign({ id: user._id, email: user.email, name: user.name, role: user.role }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN })

        res.cookie('Authorization', token, {
            httpOnly: false,
            secure: false,
            sameSite: 'lax',
            path: '/',
            maxAge: 60 * 60 * 1000
        })
        res.setHeader('Authorization', `Bearer ${token}`)
        res.setHeader('x-auth-token', token)
        res.status(200).json({ message: 'Login successful'})
    } catch (error) {
        res.status(500).json({ message: 'Error logging in', error: (error as Error).message })
    }
}

exports.updateUser = async (req:AuthenticatedRequest, res:Response) => {
    const { id, role } = req.user
    try {
        const { userId } = req.params
        const { name, email, password, gender, phone } = req.body
        
        if (id !== userId && role !== 'superadmin') {
            return res.status(401).json({ message: 'insufficient permissions' })
        }

        const salt = await bcrypt.genSalt(12)
        const hashedPassword = await bcrypt.hash(password, salt)
        const updatedUser = await User.findByIdAndUpdate(userId, { name, email, password: hashedPassword, gender, phone }, {returnDocument: 'after'})

        if (!updatedUser) {
            return res.status(404).json({ message: 'Invalid credentials' })
        }

        res.status(200).json({ message: 'User updated successfully', user: updatedUser })
    } catch (error) {
        res.status(500).json({ message: 'Error updating user', error: (error as Error).message })
    }
}

exports.deleteUser = async (req: AuthenticatedRequest, res: Response) => {
    const {id, role} = req.user
    const {userId} = req.params
    try {
        if (id !== userId && role !== 'superadmin') {
            return res.status(401).json({ message: 'insufficient permissions' })
        }

        const deletedUser = await User.findByIdAndDelete(id)

        if (!deletedUser) {
            return res.status(404).json({ message: 'Invalid credentials' })
        }

        res.send(204)
        
    } catch (error) {
        res.status(500).json({message: `Error deleting account: ${error}` || 'Server Error'})
    }
}
