import { Button } from '@/components/ui/button'
import { ShoppingCart } from 'lucide-react'

interface Product {
  id: number
  name: string
  price: number
  image: string
  category: string
  soldOut: boolean
}

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0
    }).format(price)
  }

  return (
    <div className="group bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden">
      {/* Image */}
      <div className="relative overflow-hidden">
        <img
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {product.soldOut && (
          <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
            Agotado
          </div>
        )}
        <div className="absolute top-4 right-4 bg-[#55171A] text-white px-3 py-1 rounded-full text-sm font-semibold">
          Edición Limitada
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-[#55171A] transition-colors duration-200">
          {product.name}
        </h3>
        <p className="text-2xl font-bold text-[#55171A] mb-4">
          {formatPrice(product.price)}
        </p>
        
        <div className="flex gap-3">
          <Button 
            className={`flex-1 transition-all duration-200 ${
              product.soldOut
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-[#55171A] hover:bg-[#A95158] transform hover:scale-105'
            }`}
            disabled={product.soldOut}
          >
            <ShoppingCart className="w-4 h-4 mr-2" />
            {product.soldOut ? 'Agotado' : 'Agregar'}
          </Button>
          <Button 
            variant="outline"
            className="border-[#55171A] text-[#55171A] hover:bg-[#55171A] hover:text-white"
          >
            Ver Más
          </Button>
        </div>
      </div>
    </div>
  )
}
