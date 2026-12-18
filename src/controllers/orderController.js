// src/controllers/orderController.js - Controller resource Order (GET, POST, PUT)
import * as orderService from '../services/orderService.js'

export const index = async (req, res) => {
  const orders = await orderService.getAllOrders()
  res.json({ success: true, total: orders.length, data: orders })
}

export const show = async (req, res) => {
  const id = Number(req.params.id)
  const order = await orderService.getOrderById(id)
  if (!order) {
    return res.status(404).json({ success: false, message: 'Pesanan tidak ditemukan' })
  }
  res.json({ success: true, data: order })
}

export const store = async (req, res) => {
  try {
    const order = await orderService.createOrder(req.body)
    res.status(201).json({ success: true, message: 'Pesanan berhasil dibuat', data: order })
  } catch (err) {
    res.status(400).json({ success: false, message: err.message })
  }
}

export const update = async (req, res) => {
  const id = Number(req.params.id)
  const order = await orderService.updateOrder(id, req.body)
  res.json({ success: true, message: 'Pesanan berhasil diperbarui', data: order })
}

export const destroy = async (req, res) => {
  const id = Number(req.params.id)
  await orderService.deleteOrder(id)
  res.json({ success: true, message: 'Pesanan berhasil dihapus' })
}
