// src/routes/products.js - Resource Product: GET, POST, PUT
import express from 'express'
import * as ctrl from '../controllers/productController.js'
import { validateProduct } from '../middleware/validate.js'

const router = express.Router()

router.get('/', ctrl.index)                    // GET /products
router.get('/:id', ctrl.show)                  // GET /products/:id
router.post('/', validateProduct, ctrl.store)  // POST /products
router.put('/:id', ctrl.update)                // PUT /products/:id

export default router
