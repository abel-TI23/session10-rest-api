# Write your Own Rest API - ExpressJS + Prisma

Tugas Session 10: **Write your Own Rest API** - Mata kuliah Pemrograman Berbasis Platform (TI25I), Universitas Nusa Putra.

**Mahasiswa:** Abel Hendrik M. P - NIM 20230040075

## Deskripsi

REST API dengan **3 resource** (Products, Categories, Orders) yang mengimplementasikan method **GET, POST, PUT** menggunakan **Prisma ORM** dengan database SQLite. Arsitektur mengikuti pola berlapis (layered architecture): Routes, Controllers, Services, Middleware - setiap layer punya satu tanggung jawab.

## Struktur Project

```
session10_rest_api/
├── index.js                  # Entry point: menjalankan server
├── app.js                    # Konfigurasi Express: middleware + routes
├── prisma/
│   ├── schema.prisma         # Model data: Product, Category, Order
│   ├── client.js             # Prisma Client singleton (1 pool untuk seluruh app)
│   ├── seed.js               # Data awal
│   └── migrations/           # Migrasi SQL terversi
└── src/
    ├── routes/               # Definisi endpoint per resource
    ├── controllers/          # Terima request, panggil service, kirim respons
    ├── services/             # Business logic + query Prisma
    └── middleware/
        ├── validate.js       # Validasi payload dengan zod
        └── errorHandler.js   # 404 handler + global error handler
```

## Kriteria Tugas vs Implementasi

| Kriteria Dosen | Implementasi | Status |
|---|---|---|
| Minimal 3 resource API | Product, Category, Order | Terpenuhi |
| Method GET, POST, PUT | GET/POST/PUT untuk ketiga resource | Terpenuhi |
| Menggunakan Prisma | Prisma 5 + SQLite + migrations | Terpenuhi |
| Validasi sebelum ke database | zod schema di middleware | Terpenuhi |
| Satu PrismaClient untuk seluruh app | singleton di prisma/client.js | Terpenuhi |
| Status code yang benar | 200 / 201 / 400 / 404 | Terpenuhi |

## Design Endpoint

| Method | Endpoint | Deskripsi | Success | Error |
|---|---|---|---|---|
| GET | /products | Daftar semua produk (+kategori) | 200 | - |
| GET | /products/:id | Detail produk | 200 | 404 |
| POST | /products | Tambah produk | 201 | 400 |
| PUT | /products/:id | Update produk (parsial) | 200 | 400 / 404 |
| GET | /categories | Daftar kategori (+produk) | 200 | - |
| GET | /categories/:id | Detail kategori | 200 | 404 |
| POST | /categories | Tambah kategori | 201 | 400 |
| PUT | /categories/:id | Update kategori | 200 | 400 / 404 |
| GET | /orders | Daftar pesanan (+produk) | 200 | - |
| GET | /orders/:id | Detail pesanan | 200 | 404 |
| POST | /orders | Buat pesanan (total dihitung otomatis) | 201 | 400 |
| PUT | /orders/:id | Update status/quantity pesanan | 200 | 400 / 404 |

## Cara Menjalankan

```bash
npm install                 # install dependencies
npx prisma migrate dev      # buat database dari migrasi
npm run db:seed             # isi data awal
npm start                   # jalankan server di http://localhost:3000
```

## Contoh Penggunaan

```bash
# GET: daftar produk
curl http://localhost:3000/products

# POST: tambah produk baru
curl -X POST http://localhost:3000/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Kopi Susu","price":15000,"stock":25,"categoryId":2}'

# PUT: update sebagian data produk
curl -X PUT http://localhost:3000/products/1 \
  -H "Content-Type: application/json" \
  -d '{"stock":99}'
```

## Analisis Kode

### 1. Kenapa Prisma dan bukan SQL mentah?
Prisma menghasilkan SQL yang terparameterisasi otomatis sehingga aman dari SQL injection, memberikan autocomplete tipe dari schema, dan migrasi SQL dibuat otomatis dari perubahan schema. Sesuai materi: "routes never build SQL strings".

### 2. Kenapa satu PrismaClient (singleton)?
Setiap instance PrismaClient membuka pool koneksi sendiri. Kalau dibuat per request, 100 request akan membuat 100 pool dan menyebabkan error "too many connections". Singleton di `prisma/client.js` dipakai ulang oleh semua service.

### 3. Kenapa layer dipisah (routes/controller/service)?
- **Routes**: mendaftarkan path + middleware validasi
- **Controllers**: menangani HTTP (req/res) saja
- **Services**: business logic + query database, reusable dan mudah dites
Dengan pemisahan ini, mengganti framework HTTP atau database tidak menyentuh seluruh kode.

### 4. Alur validasi dan error
Payload dicek oleh zod **sebelum** menyentuh database (400 jika tidak valid). ID yang tidak ditemukan mengembalikan 404 lewat pengecekan di controller. Error tak terduga ditangkap global error handler (4 parameter) di akhir pipeline - persis urutan: parser, routes, 404, error handler.

### 5. Relasi antar tabel
- `Product` terhubung ke `Category` (foreign key `categoryId`) - setiap produk wajib punya kategori yang valid
- `Order` terhubung ke `Product` (foreign key `productId`) - total harga dihitung dari `price * quantity` di service saat membuat order
- Index di foreign key mempercepat query join

### 6. Pengujian yang dilakukan
Semua endpoint diuji langsung dengan curl: GET list/detail, POST valid (201) dan invalid (400), PUT parsial, 404 untuk ID/route yang tidak ada, serta validasi zod (name kosong, price negatif, quantity 0, categoryId NaN). Database di-reset dengan `prisma migrate reset` sebelum dikumpulkan sehingga hanya berisi data seed.

## Teknologi

- Node.js 22, Express 5
- Prisma ORM 5 + SQLite
- zod untuk validasi
