import ProductCard from '../components/ProductCard'

type ProductType = {
  id: number
  price: number
  description: string
  brand: string
  title: string
  thumbnail: string
  rating: number
}

type ProductResponse = {
  products: ProductType[]
}

async function Product() {
  const data = await fetch('https://dummyjson.com/products', {
    cache: 'no-store',
  }).then((res) => res.json()) as ProductResponse

  return (
    <ProductCard products={data.products || []} loading={false} />
  )
}

export default Product