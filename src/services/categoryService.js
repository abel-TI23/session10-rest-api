// src/services/categoryService.js - Business logic untuk resource Category
import prisma from '../../prisma/client.js'

export const getAllCategories = async () => {
  return prisma.category.findMany({
    include: { products: true },
    orderBy: { createdAt: 'desc' },
  })
}

export const getCategoryById = async (id) => {
  return prisma.category.findUnique({
    where: { id },
    include: { products: true },
  })
}

export const createCategory = async (data) => {
  return prisma.category.create({
    data: {
      name: data.name,
      desc: data.desc || '',
    },
  })
}

export const updateCategory = async (id, data) => {
  return prisma.category.update({
    where: { id },
    data: {
      ...(data.name !== undefined && { name: data.name }),
      ...(data.desc !== undefined && { desc: data.desc }),
    },
  })
}

export const deleteCategory = async (id) => {
  return prisma.category.delete({ where: { id } })
}
