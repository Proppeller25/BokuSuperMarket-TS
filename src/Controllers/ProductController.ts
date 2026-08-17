const Product = require('../Models/Products')

import type { NextFunction, Request, Response } from "express";

const sendEmail = require('../middleware/sendMail')
const generateProductCreationEmail = require('../Templates/productEmailTemplate')

interface AuthenticatedUser {
  role: string
  name: string
}

interface AuthenticatedRequest extends Request {
  user: AuthenticatedUser;
  files?: Array<{
    path?: string;
    secure_url?: string;
  }>;
  file?: {
    path?: string;
    secure_url?: string;
  };
}

interface queryParams {
  page: number;
  limit: number;
}

//this function returns a array of string of uploaded image urls or an array provided by the user.
const getProductImages = (req: AuthenticatedRequest): string[] => {
    const uploadedImages = req.files
        ? req.files
            .map((file) => file.path || file.secure_url)
            .filter((url): url is string => Boolean(url))
        : []

    if (uploadedImages.length) return uploadedImages

    //if the provided image is an array filter out any value that is not a string and reurn the array

    if (Array.isArray(req.body.image)) {
        return req.body.image.filter((img: unknown): img is string => typeof img === 'string')
    }

    //if the provided image string is from the request body then enclose in an array and return

    if (typeof req.body.image === 'string') {
        return [req.body.image]
    }

    return []
}

//create a product
exports.createProduct = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {

        //check if all required fields are provided
        if (!req.body.name || !req.body.size || !req.body.description || !req.body.price || !req.body.quantity) {
            return res.status(400).json({ message: 'Please provide all required fields' })
        }

        const { name, size, description, price, quantity, color } = req.body
        const image = getProductImages(req)
        //require image to be compulsory only in production
        if(process.env.ENVIRONMENT === 'production' && (!image || !image.length))
            return res.status(400).json({ message: 'Please provide at least one image' })

        const product = new Product({ name, size, description, price: parseInt(price), quantity: parseInt(quantity), color, image })

        await product.save()
        
        // Generate professional HTML email
        const emailHtml = generateProductCreationEmail({
            productName: product.name,
            userName: req.user?.name || 'Unknown User',
            productPrice: product.price,
            productImage: product.image?.[0],
            productDescription: product.description
        })
        
        await sendEmail('emmanuelegbebo@gmail.com', 'New Product Created', emailHtml)

        res.status(201).json({ message: 'Product created successfully', product })
    } catch (error) {
        next(error)
        res.status(500).json({ message: 'Error creating product', error: (error as Error).message })
    }
}

//update a product
exports.updateProduct = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params //where id is the product id to be updated
        const { name, size, description, price, quantity, color } = req.body
        const image = getProductImages(req)

        //require image to be compulsory only in development
        if(process.env.ENVIRONMENT === 'production' && (!image || !image.length))
            return res.status(400).json({ message: 'Please provide at least one image' })

        const product = await Product.findByIdAndUpdate(id, { name, size, description, price: parseInt(price), quantity: parseInt(quantity), color, image }, { new: true })
        if (!product) {
            return res.status(404).json({ message: 'Product not found' })
        }   

        res.status(200).json({ message: 'Product updated successfully', product })
    }   
    catch (error) {
        next(error)
        res.status(500).json({ message: 'Error updating product', error: (error as Error).message })
    }

}

exports.getAllProducts = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    const { page = 1, limit = 10} = req.query as unknown as queryParams
    try {
        const products = await Product.find()
            .skip((page - 1) * limit)
            .limit(limit)
        res.status(200).json({ message: 'Products retrieved successfully', products })
    } catch (error) {
        next(error)
        res.status(500).json({ message: 'Error retrieving products', error: (error as Error).message })
    }
}

exports.getProductsById = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    const { id } = req.params || req.body
    try {
        const product = await Product.findById(id)
        if (!product) {
            return res.status(404).json({ message: 'Product not found' })
        }
        res.status(200).json({ message: 'Product retrieved successfully', product })
    } catch (error) {
        next(error)
        res.status(500).json({ message: 'Error retrieving product', error: (error as Error).message })
    }
}

exports.deleteProduct = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
        const {id} = req.params
        const foundProduct = await Product.findByIdAndDelete(id)
        if(!foundProduct)
            return res.status(404).json({message: 'Product not found'})
        return res.status(204).send()
    } catch (error) {
        next(error)
        res.status(500).json({ message: 'Error deleting product', error: (error as Error).message })
    }
}
