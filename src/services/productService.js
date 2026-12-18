// src/services/productService.js - Business logic untuk resource Product
import prisma from '../../prisma/client.js'

export const getAllProducts = async () => {
  return prisma.product.findMany({
    include: { category: true },
    orderBy: { createdAt: 'desc' },
  })
}

export const getProductById = async (id) => {
  return prisma.product.findUnique({
    where: { id },
    include: { category: true },
  })
}

export const createProduct = async (data) => {
  return prisma.product.create({
    data: {
      name: data.name,
      price: parseFloat(data.price),
      stock: parseInt(data.stock, 10),
      categoryId: parseInt(data.categoryId, 10),
    },
    include: { category: true },
  })
}

export const updateProduct = async (id, data) => {
  return prisma.product.update({
    where: { id },
    data: {
      ...(data.name !== undefined && { name: data.name }),
      ...(data.price !== undefined && { price: parseFloat(data.price) }),
      ...(data.stock !== undefined && { stock: parseInt(data.stock, 10) }),
      ...(data.categoryId !== undefined && { categoryId: parseInt(data.categoryId, 10) }),
    },
    include: { category: true },
  })
}

export const deleteProduct = async (id) => {
  return prisma.product.delete({ where: { id } })
}
