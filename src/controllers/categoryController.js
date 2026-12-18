// src/controllers/categoryController.js - Controller resource Category (GET, POST, PUT)
import * as categoryService from '../services/categoryService.js'

export const index = async (req, res) => {
  const categories = await categoryService.getAllCategories()
  res.json({ success: true, total: categories.length, data: categories })
}

export const show = async (req, res) => {
  const id = Number(req.params.id)
  const category = await categoryService.getCategoryById(id)
  if (!category) {
    return res.status(404).json({ success: false, message: 'Kategori tidak ditemukan' })
  }
  res.json({ success: true, data: category })
}

export const store = async (req, res) => {
  const category = await categoryService.createCategory(req.body)
  res.status(201).json({ success: true, message: 'Kategori berhasil ditambahkan', data: category })
}

export const update = async (req, res) => {
  const id = Number(req.params.id)
  const category = await categoryService.updateCategory(id, req.body)
  res.json({ success: true, message: 'Kategori berhasil diperbarui', data: category })
}

export const destroy = async (req, res) => {
  const id = Number(req.params.id)
  await categoryService.deleteCategory(id)
  res.json({ success: true, message: 'Kategori berhasil dihapus' })
}
