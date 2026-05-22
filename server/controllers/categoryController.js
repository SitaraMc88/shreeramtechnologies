import asyncHandler from 'express-async-handler'
import Category from '../models/Category.js'

export const getCategories = asyncHandler(async (req, res) => {
  const categories = await Category.find({})
  res.json(categories)
})

export const createCategory = asyncHandler(async (req, res) => {
  const category = new Category(req.body)
  const createdCategory = await category.save()
  res.status(201).json(createdCategory)
})

export const updateCategory = asyncHandler(async (req, res) => {
  const category = await Category.findById(req.params.id)
  if (category) {
    Object.assign(category, req.body)
    const updatedCategory = await category.save()
    res.json(updatedCategory)
  } else {
    res.status(404)
    throw new Error('Category not found')
  }
})

export const deleteCategory = asyncHandler(async (req, res) => {
  const category = await Category.findById(req.params.id)
  if (category) {
    await category.deleteOne()
    res.json({ message: 'Category removed' })
  } else {
    res.status(404)
    throw new Error('Category not found')
  }
})
