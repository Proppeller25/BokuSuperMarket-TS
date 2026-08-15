const Product = require('../Models/Products')

import type { NextFunction, Request, Response } from "express";

interface AuthenticatedUser {
  role: string
}

interface AuthenticatedRequest extends Request {
  user: AuthenticatedUser;
  file: {
    path: string;
    secure_url: string;
  };
}

interface queryParams {
  page: number;
  limit: number;
}

//create a product
exports.createProduct = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {

        //check if all required fields are provided
        if (!req.body.name || !req.body.size || !req.body.description || !req.body.price || !req.body.quantity) {
            return res.status(400).json({ message: 'Please provide all required fields' })
        }

        const { name, size, description, price, quantity, color } = req.body
        const image = req.file?.path || req.file?.secure_url || req.body.image || ''

        const product = new Product({ name, size, description, price: parseInt(price), quantity: parseInt(quantity), color, image })

        await product.save()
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

        const product = await Product.findByIdAndUpdate(id, { name, size, description, price: parseInt(price), quantity: parseInt(quantity), color }, { new: true })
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
