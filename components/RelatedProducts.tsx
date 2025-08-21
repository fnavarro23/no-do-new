import Link from "next/link"

const allProducts = [
  {
    id: "1",
    name: "CAMISETA NO-DOS CLASSIC",
    price: 30,
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20250806-WA0003.jpg-jHcuHMRBm0gKpDrEWPnMpXYBcQNolf.jpeg",
  },
  {
    id: "2",
    name: "SUDADERA COLLECTIVE",
    price: 30,
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20250821-WA0007.jpg-q6MAxITZVsnWuMxwtTlrc5TXQVNWff.jpeg",
  },
  {
    id: "3",
    name: "CAMISETA SPLASH DESIGN",
    price: 30,
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20250806-WA0002.jpg-pw6RiCZttd5NSpQpsL1hSvwrlTMtUg.jpeg",
  },
  {
    id: "4",
    name: "CAMISETA OVERSIZED",
    price: 30,
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20250821-WA0004.jpg-Y7QSm1lljbW9miaOIEVhXXjiDHOU6q.jpeg",
  },
]

interface RelatedProductsProps {
  currentProductId: string
}

export default function RelatedProducts({ currentProductId }: RelatedProductsProps) {
  const relatedProducts = allProducts.filter((product) => product.id !== currentProductId).slice(0, 3)

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
    }).format(price)
  }

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-light tracking-wider text-black mb-12 text-center">También te puede interesar</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {relatedProducts.map((product) => (
            <Link key={product.id} href={`/product/${product.id}`} className="group">
              <div className="aspect-[3/4] bg-white mb-4 overflow-hidden">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="space-y-2">
                <h3 className="text-sm font-medium text-gray-900 tracking-wide group-hover:text-black transition-colors">
                  {product.name}
                </h3>
                <p className="text-sm text-gray-600">{formatPrice(product.price)}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
