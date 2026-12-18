// src/controllers/productController.js - Controller resource Product (GET, POST, PUT)
import * as productService from '../services/productService.js'

export const index = async (req, res) => {
  const products = await productService.getAllProducts()
  res.json({ success: true, total: products.length, data: products })
}

export const show = async (req, res) => {
  const id = Number(req.params.id)
  const product = await productService.getProductById(id)
  if (!product) {
    return res.status(404).json({ success: false, message: 'Produk tidak ditemukan' })
  }
  res.json({ success: true, data: product })
}

export const store = async (req, res) => {
  const product = await productService.createProduct(req.body)
  res.status(201).json({ success: true, message: 'Produk berhasil ditambahkan', data: product })
}

export const update = async (req, res) => {
  const id = Number(req.params.id)
  const product = await productService.updateProduct(id, req.body)
  res.json({ success: true, message: 'Produk berhasil diperbarui', data: product })
}

export const destroy = async (req, res) => {
  const id = Number(req.params.id)
  await productService.deleteProduct(id)
  res.json({ success: true, message: 'Produk berhasil dihapus' })
}
