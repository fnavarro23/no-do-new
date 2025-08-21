import { notFound } from "next/navigation"
import Header from "@/components/Header"
import ProductDetail from "@/components/ProductDetail"
import RelatedProducts from "@/components/RelatedProducts"
import Footer from "@/components/Footer"
import WhatsAppButton from "@/components/WhatsAppButton"

// Datos de productos (en una app real vendría de una base de datos)
const products = [
  {
    id: "1",
    name: "CAMISETA NO-DOS CLASSIC",
    price: 30, // Updated price
    description:
      "Camiseta clásica de algodón 100% con logo NO-DOS bordado. Corte regular, perfecta para el día a día. Diseño minimalista que representa la esencia de la marca.",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20250806-WA0003.jpg-jHcuHMRBm0gKpDrEWPnMpXYBcQNolf.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20250806-WA0001.jpg-phJTMfD6UWd5a9bLXyA18hLz0GfdSM.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20250806-WA0004.jpg-CAIChK5HOZvt3UbROwpcPovXGAhZJv.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20250821-WA0003.jpg-hvhCEeGpDdT31oUJu1l3KU2xAjTDX8.jpeg", // Updated image
    ],
    sizes: ["S", "M", "L", "XL"],
    category: "camisetas",
    details: [
      "100% Algodón premium",
      "Logo NO-DOS bordado",
      "Corte regular unisex",
      "Cuello redondo reforzado",
      "Lavado a máquina 30°C",
    ],
  },
  {
    id: "2",
    name: "SUDADERA COLLECTIVE",
    price: 30, // Updated price
    description:
      "Sudadera oversized de la línea Collective. Confeccionada en algodón premium con interior afelpado. Incluye capucha ajustable y bolsillo canguro.",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20250806-WA0005.jpg-xuprTJ3JHarDVaU6zVmq1CCbjnIjh2.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20250806-WA0006.jpg-QUbCd0nRUTUQpCMXcKWoHpROP1AKFC.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20250806-WA0001.jpg-phJTMfD6UWd5a9bLXyA18hLz0GfdSM.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20250821-WA0005.jpg-57ndRiHzAzXTyiTYNNn0EATSJU9Qxn.jpeg", // Updated image
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    category: "sudaderas",
    details: [
      "80% Algodón, 20% Poliéster",
      "Interior afelpado",
      "Corte oversized",
      "Capucha con cordones",
      "Bolsillo canguro frontal",
    ],
  },
  {
    id: "3",
    name: "CAMISETA SPLASH DESIGN",
    price: 30, // Updated price
    description:
      "Edición limitada con diseño gráfico exclusivo de salpicaduras. Estampado en serigrafía de alta calidad que no se desvanece con los lavados.",
    images: [
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20250806-WA0002.jpg-pw6RiCZttd5NSpQpsL1hSvwrlTMtUg.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20250806-WA0007.jpg-NY2y4CpmX1KvwrCv8dtIfe90cOWr2e.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20250806-WA0004.jpg-CAIChK5HOZvt3UbROwpcPovXGAhZJv.jpeg",
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20250821-WA0009.jpg-c880oTlTjqYpPb33VRCYCj1ts2FKvE.jpeg", // Updated image
    ],
    sizes: ["S", "M", "L", "XL"],
    category: "camisetas",
    details: [
      "100% Algodón orgánico",
      "Estampado en serigrafía",
      "Edición limitada",
      "Diseño gráfico exclusivo",
      "Resistente al lavado",
    ],
  },
]

interface ProductPageProps {
  params: {
    id: string
  }
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = products.find((p) => p.id === params.id)

  if (!product) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <ProductDetail product={product} />
      <RelatedProducts currentProductId={product.id} />
      <Footer />
      <WhatsAppButton />
    </div>
  )
}

export function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }))
}
