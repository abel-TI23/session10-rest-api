// app.js - Konfigurasi Express app (middleware, routes)
import express from 'express'
import { errorHandler, notFound } from './src/middleware/errorHandler.js'

import productRoutes from './src/routes/products.js'
import categoryRoutes from './src/routes/categories.js'
import orderRoutes from './src/routes/orders.js'

const app = express()

// 1. Parser JSON
app.use(express.json())

// ROUTE ROOT
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Write your Own Rest API - Platform Based Programming',
    student: { name: 'Abel Hendrik M. P', nim: '20230040075', class: 'TI25I' },
    documentation: {
      products: {
        list: 'GET /products',
        detail: 'GET /products/:id',
        create: 'POST /products',
        update: 'PUT /products/:id',
      },
      categories: {
        list: 'GET /categories',
        detail: 'GET /categories/:id',
        create: 'POST /categories',
        update: 'PUT /categories/:id',
      },
      orders: {
        list: 'GET /orders',
        detail: 'GET /orders/:id',
        create: 'POST /orders',
        update: 'PUT /orders/:id',
      },
    },
  })
})

// 3. Routes
app.use('/products', productRoutes)
app.use('/categories', categoryRoutes)
app.use('/orders', orderRoutes)

// 4. 404 handler
app.use(notFound)

// 5. Global error handler
app.use(errorHandler)

export default app
