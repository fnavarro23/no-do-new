"use client"

import { useState } from "react"
import { ArrowLeft, Heart, Share2 } from "lucide-react"
import { useRouter } from "next/navigation"
import ProductGallery from "./ProductGallery"

interface Product {
  id: string
  name: string
  price: number
  description: string
  images: string[]
  sizes: string[]
  category: string
  details: string[]
}

interface ProductDetailProps {
  product: Product
}

export default function ProductDetail({ product }: ProductDetailProps) {
  const [selectedSize, setSelectedSize] = useState<string>("")
  const [quantity, setQuantity] = useState(1)
  const [isWishlisted, setIsWishlisted] = useState(false)
  const router = useRouter()

  const formatPrice = (price: number) => {
    return `$${price}`
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert("Por favor selecciona una talla")
      return
    }
    // Aquí iría la lógica para agregar al carrito
    console.log("Agregado al carrito:", { product, selectedSize, quantity })
  }

  return (
    <div className="pt-16">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <button
          onClick={() => router.back()}
          className="flex items-center text-sm text-gray-600 hover:text-black transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Volver
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Galería de imágenes */}
          <div>
            <ProductGallery images={product.images} productName={product.name} />
          </div>

          {/* Información del producto */}
          <div className="space-y-8">
            {/* Header */}
            <div>
              <h1 className="text-3xl font-light tracking-wider text-black mb-4">{product.name}</h1>
              <p className="text-2xl text-black font-light">{formatPrice(product.price)}</p>
            </div>

            {/* Descripción */}
            <div>
              <p className="text-gray-600 leading-relaxed">{product.description}</p>
            </div>

            {/* Selector de talla */}
            <div>
              <h3 className="text-sm font-medium text-black mb-4 tracking-wide">TALLA</h3>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-12 h-12 border text-sm font-medium transition-colors ${
                      selectedSize === size
                        ? "border-black bg-black text-white"
                        : "border-gray-300 text-gray-700 hover:border-black"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Cantidad */}
            <div>
              <h3 className="text-sm font-medium text-black mb-4 tracking-wide">CANTIDAD</h3>
              <div className="flex items-center border border-gray-300 w-fit">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-2 text-gray-600 hover:text-black transition-colors"
                >
                  -
                </button>
                <span className="px-4 py-2 border-l border-r border-gray-300 min-w-[60px] text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-2 text-gray-600 hover:text-black transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            {/* Botones de acción */}
            <div className="space-y-4">
              <button
                onClick={handleAddToCart}
                className="w-full bg-black text-white py-4 text-sm font-medium tracking-wider hover:bg-gray-800 transition-colors"
              >
                AGREGAR AL CARRITO
              </button>

              <div className="flex gap-4">
                <button
                  onClick={() => setIsWishlisted(!isWishlisted)}
                  className={`flex-1 border py-3 text-sm font-medium tracking-wide transition-colors ${
                    isWishlisted
                      ? "border-red-500 text-red-500"
                      : "border-gray-300 text-gray-700 hover:border-black hover:text-black"
                  }`}
                >
                  <Heart className={`w-4 h-4 mx-auto ${isWishlisted ? "fill-current" : ""}`} />
                </button>
                <button className="flex-1 border border-gray-300 text-gray-700 py-3 text-sm font-medium tracking-wide hover:border-black hover:text-black transition-colors">
                  <Share2 className="w-4 h-4 mx-auto" />
                </button>
              </div>
            </div>

            {/* Detalles del producto */}
            <div>
              <h3 className="text-sm font-medium text-black mb-4 tracking-wide">DETALLES</h3>
              <ul className="space-y-2">
                {product.details.map((detail, index) => (
                  <li key={index} className="text-sm text-gray-600">
                    • {detail}
                  </li>
                ))}
              </ul>
            </div>

            {/* Información de envío */}
            <div className="border-t border-gray-200 pt-8">
              <div className="space-y-4 text-sm text-gray-600">
                <div>
                  <strong className="text-black">Envío gratuito</strong> en compras superiores a $80.000
                </div>
                <div>
                  <strong className="text-black">Entrega:</strong> 2-5 días hábiles
                </div>
                <div>
                  <strong className="text-black">Devoluciones:</strong> 30 días para cambios y devoluciones
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
