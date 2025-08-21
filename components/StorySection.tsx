export default function StorySection() {
  return (
    <section id="historia" className="py-20 bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Imagen */}
          <div className="order-2 lg:order-1">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Imagen%20de%20WhatsApp%202025-08-21%20a%20las%2014.27.29_cceb0c95.jpg-9yzGFS9iebXNove57thEvUe9XYIPQU.jpeg"
              alt="Comunidad NO-DOS"
              className="w-full h-[600px] object-cover"
            />
          </div>

          {/* Contenido */}
          <div className="order-1 lg:order-2 space-y-8">
            <h2 className="text-4xl md:text-5xl font-light tracking-wider">Conoce un poco de Nosotros    </h2>
            <p className="text-lg font-light leading-relaxed text-gray-300">
              NO-DOS nació de la necesidad de crear algo auténtico en un mundo lleno de imitaciones. Cada prenda cuenta una historia, cada diseño es unico e irrepetible de la colección.           
            </p>
            <p className="text-lg font-light leading-relaxed text-gray-300">
              Somos más que una marca de ropa. Somos una comunidad de jóvenes que creen en la expresión personal, en la
              calidad sobre la cantidad, y en el poder transformador del streetwear auténtico.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
