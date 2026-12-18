// src/middleware/errorHandler.js - Global error handler (4 params, di paling bawah)
export const errorHandler = (err, req, res, next) => {
  console.error(err.stack || err.message)
  const status = err.status || 500
  res.status(status).json({
    success: false,
    message: err.message || 'Terjadi kesalahan pada server',
  })
}

export const notFound = (req, res, next) => {
  const error = new Error(`Route tidak ditemukan: ${req.originalUrl}`)
  error.status = 404
  next(error)
}
