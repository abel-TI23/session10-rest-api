// src/routes/categories.js - Resource Category: GET, POST, PUT
import express from 'express'
import * as ctrl from '../controllers/categoryController.js'
import { validateCategory } from '../middleware/validate.js'

const router = express.Router()

router.get('/', ctrl.index)                       // GET /categories
router.get('/:id', ctrl.show)                     // GET /categories/:id
router.post('/', validateCategory, ctrl.store)    // POST /categories
router.put('/:id', ctrl.update)                   // PUT /categories/:id

export default router
