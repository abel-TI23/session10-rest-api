// src/services/orderService.js - Business logic untuk resource Order
import prisma from '../../prisma/client.js'

export const getAllOrders = async () => {
  return prisma.order.findMany({
    include: { product: { include: { category: true } } },
    orderBy: { createdAt: 'desc' },
  })
}

export const getOrderById = async (id) => {
  return prisma.order.findUnique({
    where: { id },
    include: { product: { include: { category: true } } },
  })
}

export const createOrder = async (data) => {
  const product = await prisma.product.findUnique({ where: { id: parseInt(data.productId, 10) } })
  if (!product) throw new Error('Produk tidak ditemukan')
  const total = product.price * parseInt(data.quantity, 10)

  return prisma.order.create({
    data: {
      productId: parseInt(data.productId, 10),
      quantity: parseInt(data.quantity, 10),
      total,
      status: data.status || 'pending',
    },
    include: { product: { include: { category: true } } },
  })
}

export const updateOrder = async (id, data) => {
  return prisma.order.update({
    where: { id },
    data: {
      ...(data.quantity !== undefined && { quantity: parseInt(data.quantity, 10) }),
      ...(data.status !== undefined && { status: data.status }),
    },
    include: { product: { include: { category: true } } },
  })
}

export const deleteOrder = async (id) => {
  return prisma.order.delete({ where: { id } })
}
