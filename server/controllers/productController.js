import asyncHandler from 'express-async-handler'
import mongoose from 'mongoose'
import Product from '../models/Product.js'
import Category from '../models/Category.js'

export const getProducts = asyncHandler(async (req, res) => {
  const { category, subCategory, megapixel, cameraMode, search } = req.query
  const filter = {}

  if (category) {
    if (mongoose.Types.ObjectId.isValid(category)) {
      filter.category = category
    } else {
      const categoryDoc = await Category.findOne({ slug: category })
      if (categoryDoc) filter.category = categoryDoc._id
    }
  }

  if (subCategory) filter.subCategory = subCategory
  if (megapixel) filter.megapixel = megapixel
  if (cameraMode) filter.cameraMode = cameraMode
  if (search) filter.name = { $regex: search, $options: 'i' }

  const products = await Product.find(filter).populate('category', 'name slug').sort({ createdAt: -1 })
  res.json(products)
})

export const getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id).populate('category', 'name slug')
  if (product) {
    res.json(product)
  } else {
    res.status(404)
    throw new Error('Product not found')
  }
})

export const createProduct = asyncHandler(async (req, res) => {
  const product = new Product(req.body)
  const createdProduct = await product.save()
  res.status(201).json(createdProduct)
})

export const updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id)
  if (product) {
    Object.assign(product, req.body)
    const updatedProduct = await product.save()
    res.json(updatedProduct)
  } else {
    res.status(404)
    throw new Error('Product not found')
  }
})

export const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id)
  if (product) {
    await product.deleteOne()
    res.json({ message: 'Product removed' })
  } else {
    res.status(404)
    throw new Error('Product not found')
  }
})
