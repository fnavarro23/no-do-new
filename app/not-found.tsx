import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <div className="pt-16 flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <h1 className="text-6xl font-light tracking-wider text-black mb-4">404</h1>
          <h2 className="text-2xl font-light tracking-wide text-gray-600 mb-8">
            Producto no encontrado
          </h2>
          <p className="text-gray-600 mb-8 max-w-md">
            El producto que buscas no existe o ha sido movido. 
            Explora nuestra colección completa.
          </p>
          <Link 
            href="/"
            className="bg-black text-white px-8 py-3 text-sm font-medium tracking-wider hover:bg-gray-800 transition-colors duration-200"
          >
            VOLVER A LA TIENDA
          </Link>
        </div>
      </div>
      <Footer />
    </div>
  )
}
