// index.js - Entry point server
import app from './app.js'

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
  console.log('======================================================')
  console.log(` REST API Server aktif di http://localhost:${PORT}`)
  console.log(` Developer: Abel Hendrik M. P (20230040075) - TI25I`)
  console.log(` Mata Kuliah: Pemrograman Berbasis Platform`)
  console.log(` Tugas: Write your Own Rest API (Prisma + Express)`)
  console.log('======================================================')
})
