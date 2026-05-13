import React from 'react'

function Order() {
  return (
    <div className="h-screen flex flex-col items-center justify-center gap-4">
      <i className="fab fa-facebook text-9xl text-blue-700 transition hover:text-blue-800 cursor-pointer"></i>
      <i className="fab fa-twitter text-9xl text-blue-400 transition hover:text-blue-500 cursor-pointer"></i>
      <i className="fab fa-instagram text-9xl text-pink-500 transition hover:text-pink-600 cursor-pointer"></i>
    </div>
  )
}

export default Order