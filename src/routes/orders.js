// src/routes/orders.js - Resource Order: GET, POST, PUT
import express from 'express'
import * as ctrl from '../controllers/orderController.js'
import { validateOrder } from '../middleware/validate.js'

const router = express.Router()

router.get('/', ctrl.index)                    // GET /orders
router.get('/:id', ctrl.show)                  // GET /orders/:id
router.post('/', validateOrder, ctrl.store)    // POST /orders
router.put('/:id', ctrl.update)                // PUT /orders/:id

export default router
