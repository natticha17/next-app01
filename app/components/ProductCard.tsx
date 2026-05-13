'use client'
import React from 'react'

type ProductProps = {
  id: number
  price: number
  description: string
  brand: string
  title: string
  thumbnail: string
  rating: number
}

function ProductCard({ products, loading }: { products: ProductProps[], loading: boolean }) {
  return (
    <main className="mx-auto min-h-[80vh] max-w-7xl px-4 py-10 sm:px-6 lg:px-8 pt-25">
      <section className="mb-8 rounded-3xl border border-slate-200/80 bg-white/90 p-8 shadow-xl shadow-slate-900/5 backdrop-blur-sm dark:border-slate-800/80 dark:bg-slate-950/85 dark:text-slate-100">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-teal-600">Product catalog</p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 dark:text-white">สินค้าทั้งหมด</h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-500 dark:text-slate-400">
              รวมสินค้าจาก API ตัวอย่าง พร้อมคำอธิบาย ราคา และสถานะ พร้อมให้เลือกดูได้สะดวก
            </p>
          </div>
          <div className="rounded-3xl border border-slate-200/80 bg-slate-50 px-5 py-4 text-sm text-slate-700 shadow-sm dark:border-slate-800/80 dark:bg-slate-900 dark:text-slate-300">
            <p className="font-semibold text-slate-950 dark:text-white">{loading ? 'Loading products...' : `${products.length} items available`}</p>
          </div>
        </div>
      </section>

      {loading ? (
        <div className="grid min-h-[40vh] place-items-center rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-10 text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
          <p>กำลังโหลดสินค้า...</p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {products.map((product: ProductProps) => (
            <article key={product.id} className="group overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl dark:border-slate-800/80 dark:bg-slate-900">
              <div className="overflow-hidden bg-slate-100">
                <img
                  src={product.thumbnail}
                  alt={product.description}
                  className="h-64 w-full object-contain transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="space-y-4 p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.25em] text-teal-600">{product.brand}</p>
                    <h2 className="mt-3 text-lg font-semibold text-slate-950 dark:text-white">{product.title}</h2>
                  </div>
                  <span className="rounded-full bg-teal-500/10 px-3 py-1 text-sm font-semibold text-teal-700 dark:text-teal-300">
                    ⭐ {product.rating}
                  </span>
                </div>
                <p className="text-sm leading-6 text-slate-500 dark:text-slate-400">{product.description}</p>
                <div className="flex items-center justify-between gap-4">
                  <p className="text-xl font-semibold text-slate-950 dark:text-white">฿{product.price.toFixed(2)}</p>
                  <button className="rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-teal-500 dark:hover:bg-teal-400">
                    ดูสินค้า
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  )
}

export default ProductCard