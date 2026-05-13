'use client'

type paramsProps = {
  id: string
}

type searchParamsProps = {
  price: string ,
  sort: string 
}

function ProductSingle({params, searchParams}: {params: paramsProps, searchParams: searchParamsProps}) {
    const { id } = params
    const { price, sort } = searchParams
    return (
      <div className="h-screen flex flex-col items-center justify-center gap-4">
        <h1>Product Single</h1>
        <p>Product ID: {id}</p>
        <p>Search Param: {price} {sort}</p>
        <p>{JSON.stringify(params)}</p>
        <p>{JSON.stringify(searchParams)}</p>
      </div>
    )
}


// function ProductSingle() {
//   const params = useParams();
//   const searchParams = useSearchParams();
//   return (
//     <div className="h-screen flex flex-col items-center justify-center gap-4">
//       <h1>Product Single</h1>
//       <p>Product ID: {params.id}</p>
//       <p>Search Param: {searchParams.get('price')} {searchParams.get('sort')}</p>
//       <p>{JSON.stringify(params)}</p>
//       <p>{searchParams.toString()}</p>
//     </div>
//   )
// }

export default ProductSingle