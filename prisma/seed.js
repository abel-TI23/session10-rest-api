// prisma/seed.js - Seed data awal untuk 3 resource
import prisma from './client.js'

async function main() {
  // Kategori
  const kategoriMakanan = await prisma.category.upsert({
    where: { name: 'Makanan' },
    update: {},
    create: { name: 'Makanan', desc: 'Makanan utama dan ringan' },
  })
  const kategoriMinuman = await prisma.category.upsert({
    where: { name: 'Minuman' },
    update: {},
    create: { name: 'Minuman', desc: 'Minuman segar dan panas' },
  })

  // Produk
  await prisma.product.upsert({
    where: { id: 1 },
    update: {},
    create: {
      name: 'Nasi Goreng',
      price: 25000,
      stock: 10,
      categoryId: kategoriMakanan.id,
    },
  })
  await prisma.product.upsert({
    where: { id: 2 },
    update: {},
    create: {
      name: 'Es Teh',
      price: 8000,
      stock: 20,
      categoryId: kategoriMinuman.id,
    },
  })
  await prisma.product.upsert({
    where: { id: 3 },
    update: {},
    create: {
      name: 'Mie Ayam',
      price: 18000,
      stock: 15,
      categoryId: kategoriMakanan.id,
    },
  })

  // Pesanan
  await prisma.order.upsert({
    where: { id: 1 },
    update: {},
    create: {
      productId: 1,
      quantity: 2,
      total: 50000,
      status: 'completed',
    },
  })

  console.log('Seed selesai: kategori, produk, dan pesanan siap digunakan.')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
