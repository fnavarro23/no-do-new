"use client"

import { useState } from "react"
import Link from "next/link"

const products = [
  {
    id: 1,
    name: "CAMISETA NO-DOS CLASSIC",
    price: "$30",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20250806-WA0003.jpg-jHcuHMRBm0gKpDrEWPnMpXYBcQNolf.jpeg",
    category: "camisetas",
  },
  {
    id: 2,
    name: "SUDADERA COLLECTIVE",
    price: "$30",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20250821-WA0005.jpg-57ndRiHzAzXTyiTYNNn0EATSJU9Qxn.jpeg",
    category: "sudaderas",
  },
  {
    id: 3,
    name: "CAMISETA SPLASH DESIGN",
    price: "$30",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20250806-WA0002.jpg-pw6RiCZttd5NSpQpsL1hSvwrlTMtUg.jpeg",
    category: "camisetas",
  },
  {
    id: 4,
    name: "CAMISETA OVERSIZED",
    price: "$30",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20250821-WA0004.jpg-Y7QSm1lljbW9miaOIEVhXXjiDHOU6q.jpeg",
    category: "camisetas",
  },
  {
    id: 5,
    name: "CAMISETA COLLECTIVE DETAIL",
    price: "$30",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20250821-WA0009.jpg-c880oTlTjqYpPb33VRCYCj1ts2FKvE.jpeg",
    category: "camisetas",
  },
  {
    id: 6,
    name: "CAMISETA GRUPO EDITION",
    price: "$30",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20250821-WA0003.jpg-hvhCEeGpDdT31oUJu1l3KU2xAjTDX8.jpeg",
    category: "camisetas",
  },
]

export default function ProductGrid() {
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null)

  return (
    <section id="tienda" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Grid de productos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/product/${product.id}`}
              className="group cursor-pointer"
              onMouseEnter={() => setHoveredProduct(product.id)}
              onMouseLeave={() => setHoveredProduct(null)}
            >
              {/* Imagen del producto */}
              <div className="aspect-[3/4] bg-gray-100 mb-4 overflow-hidden">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Información del producto */}
              <div className="space-y-2">
                <h3 className="text-sm font-medium text-gray-900 tracking-wide">{product.name}</h3>
                <p className="text-sm text-gray-600">{product.price}</p>

                {/* Botón que aparece en hover */}
                <div
                  className={`transition-opacity duration-200 ${
                    hoveredProduct === product.id ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <span className="text-xs font-medium text-black border-b border-black hover:border-gray-400 transition-colors duration-200">
                    VER DETALLES
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
