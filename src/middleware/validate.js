// src/middleware/validate.js - Validasi payload dengan zod (sesuai materi dosen:
// "Validate the body before it reaches the database")
import { z } from 'zod'

// Schema resource Product
export const productSchema = z.object({
  name: z.string().trim().min(1, 'Field name wajib diisi'),
  price: z.coerce.number().positive('Field price harus angka positif'),
  stock: z.coerce.number().int('Field stock harus bilangan bulat').min(0, 'Field stock harus >= 0'),
  categoryId: z.coerce.number().int().positive('Field categoryId wajib diisi'),
})

// Schema resource Category
export const categorySchema = z.object({
  name: z.string().trim().min(1, 'Field name wajib diisi'),
  desc: z.string().trim().optional().default(''),
})

// Schema resource Order
export const orderSchema = z.object({
  productId: z.coerce.number().int().positive('Field productId wajib diisi'),
  quantity: z.coerce.number().int().min(1, 'Field quantity harus >= 1'),
  status: z.string().optional(),
})

// Factory middleware zod: ganti schema sesuai resource
export const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body)
  if (!result.success) {
    const msg = result.error.issues.map((i) => i.message).join('; ')
    return res.status(400).json({ success: false, message: msg })
  }
  req.body = result.data // payload yang sudah tervalidasi & dinormalisasi
  next()
}

export const validateProduct = validate(productSchema)
export const validateCategory = validate(categorySchema)
export const validateOrder = validate(orderSchema)
