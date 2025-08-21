const beginningsProducts = [
  {
    id: 1,
    name: "CAMISETA ESSENTIAL WHITE",
    price: "$30",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20250806-WA0001.jpg-phJTMfD6UWd5a9bLXyA18hLz0GfdSM.jpeg",
  },
  {
    id: 2,
    name: "SUDADERA COLLECTIVE BEIGE",
    price: "$30",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20250821-WA0007.jpg-q6MAxITZVsnWuMxwtTlrc5TXQVNWff.jpeg",
  },
  {
    id: 3,
    name: "CAMISETA SPLASH BLACK",
    price: "$30",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20250821-WA0010.jpg-cnEkZeupvuXqIRcdCgeLJrvr5kyJeP.jpeg",
  },
  {
    id: 4,
    name: "CAMISETA LOGO SMALL",
    price: "$30",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20250821-WA0006.jpg-SvEn1pLFVC3Km9nZR6IDiEv2t2YepW.jpeg",
  },
  {
    id: 5,
    name: "CAMISETA COLLECTIVE DETAIL",
    price: "$30",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20250806-WA0006.jpg-QUbCd0nRUTUQpCMXcKWoHpROP1AKFC.jpeg",
  },
  {
    id: 6,
    name: "CAMISETA GRAPHIC TEE",
    price: "$30",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20250806-WA0002.jpg-pw6RiCZttd5NSpQpsL1hSvwrlTMtUg.jpeg",
  },
]

export default function BeginningsSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-light tracking-wider text-black mb-4">Beginnings</h2>
          <p className="text-lg text-gray-600 font-light max-w-2xl mx-auto">
            Donde todo comenzó. Nuestra colección fundacional que estableció las bases del estilo NO-DOS que conoces
            hoy.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {beginningsProducts.map((product) => (
            <div key={product.id} className="group cursor-pointer">
              {/* Imagen del producto */}
              <div className="aspect-[3/4] bg-white mb-4 overflow-hidden">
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
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
