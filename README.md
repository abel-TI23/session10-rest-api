# Laporan Tugas Sesi 10: Write your Own Rest API
**Mata Kuliah:** Pemrograman Berbasis Platform (TI25I)  
**Dosen Pengampu:** Nugraha, M.Kom  
**Nama Mahasiswa:** Abel Hendrik M. P  
**NIM:** 20230040075  
**Program Studi:** Teknik Informatika  

---

## 1. Pendahuluan
Pada tugas Sesi 10 ini, saya membuat sebuah **REST API** menggunakan **Express.js (v5)**, **Prisma ORM (v5)** dengan database **SQLite**, serta **Zod** untuk validasi data. Arsitektur yang saya gunakan adalah **Clean Architecture (Layered)** yang memisahkan tanggung jawab menjadi beberapa layer: Routes, Controllers, Services, dan Middleware.

Aplikasi ini mengelola 3 resource utama: **Products**, **Categories**, dan **Orders**, dengan dukungan penuh untuk method **GET, POST, dan PUT**.

---

## 2. Struktur Proyek
Berikut adalah struktur direktori proyek yang saya bangun:
```
session10_rest_api/
├── index.js                  # Entry point (menjalankan server Express)
├── app.js                    # Konfigurasi Express, middleware, & routing
├── prisma/
│   ├── schema.prisma         # Definisi model database (Product, Category, Order)
│   ├── client.js             # Prisma Client singleton (menghindari connection pool exhaustion)
│   ├── seed.js               # Skrip untuk mengisi data awal (seed)
│   └── migrations/           # Riwayat migrasi SQL terversi
└── src/
    ├── routes/               # Routing per resource (products, categories, orders)
    ├── controllers/          # Request handler (menerima req, memanggil service, kirim res)
    ├── services/             # Business logic & query database via Prisma
    └── middleware/
        ├── validate.js       # Validasi payload menggunakan Zod schema
        └── errorHandler.js   # Global error handler & 404 handler
```

---

## 3. Desain Database & Relasi (Prisma Schema)
Saya mendefinisikan 3 model di `prisma/schema.prisma`:
- **Category**: Memiliki relasi one-to-many ke `Product`.
- **Product**: Memiliki relasi ke `Category` (foreign key `categoryId`) dan relasi ke `Order`.
- **Order**: Menyimpan transaksi pemesanan produk (`productId`, `quantity`, `totalPrice`, `status`).

---

## 4. Validasi Zod & Alur Kerja Request
Sesuai materi perkuliahan, setiap request `POST` dan `PUT` divalidasi menggunakan **Zod** di middleware sebelum masuk ke database. Jika payload tidak valid (misal: harga negatif, nama kosong), API langsung mengembalikan status **400 Bad Request** beserta pesan error yang jelas.

---

## 5. Dokumentasi Validasi & Screenshot Pengujian
Berikut adalah bukti pengujian dan validasi endpoint yang saya lakukan:

### A. Root Endpoint (`GET /`)
Menampilkan informasi identitas mahasiswa dan daftar endpoint yang tersedia.
![Root Endpoint](docs/screenshots/01_root_endpoint.png)

### B. Products Endpoint (`GET /products`)
Mengambil daftar seluruh produk beserta relasi kategorinya.
![Get Products](docs/screenshots/02_get_products.png)

### C. Categories Endpoint (`GET /categories`)
Mengambil daftar kategori beserta produk di dalamnya.
![Get Categories](docs/screenshots/03_get_categories.png)

### D. Orders Endpoint (`GET /orders`)
Mengambil daftar pesanan.
![Get Orders](docs/screenshots/04_get_orders.png)

### E. Pengujian POST, PUT, dan Validasi Zod
- **POST Valid (201 Created):** Berhasil menambahkan data baru.
- **POST Invalid (400 Bad Request):** Ditolak oleh Zod validation karena field kosong/negatif.
- **PUT (200 OK):** Berhasil memperbarui data secara parsial.
- **GET 404:** Mengembalikan status 404 saat resource tidak ditemukan.
![POST PUT Validation](docs/screenshots/05_post_put_validation.png)

---

## 6. Cara Menjalankan Proyek Secara Lokal
```bash
# 1. Clone repository
git clone https://github.com/abel-TI23/session10-rest-api.git
cd session10-rest-api

# 2. Install dependencies
npm install

# 3. Setup database & jalankan migrasi Prisma
npx prisma migrate dev --name init_rest_api

# 4. Seed data awal
npm run db:seed

# 5. Jalankan server (port 3000)
npm start
```
