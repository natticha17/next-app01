'use client'
import { useRouter } from "next/navigation"
import { useEffect } from "react"




function NotFound() {
  const router = useRouter()
  useEffect(() => {
    setTimeout(() => {
      router.replace("/")
    }, 3000)
  }, [])
  return (
    <div className="h-screen flex flex-col items-center justify-center gap-4 ">
      <h1 className="text-8xl text-red-600"> 404 NotFound</h1>
      <p className="text-xl text-gray-600">ขออภัย ไม่พบหน้าที่คุณกำลังค้นหา</p>
    </div>
  )
}

export default NotFound