export default function Hero() {
  return (
    <section id="inicio" className="relative h-screen flex items-center justify-center bg-gray-50 pt-16">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20250821-WA0010.jpg-EXpcq766HwaPYNPS6ZIMoDcfq0WVXb.jpeg"
          alt="Tienda NO-DOS"
          className="w-full h-full object-cover object-center filter blur-sm"
        />
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
        <h1 className="text-5xl md:text-7xl font-light mb-6 tracking-wider">No-dos</h1>
        <p className="text-lg md:text-xl mb-8 font-light tracking-wide max-w-2xl mx-auto">
          Descubre la colección Nro #001 NO-DOS. Ropa urbana que define tu estilo único y auténtico.
        </p>
        <a
          href="#tienda"
          className="bg-white text-black px-8 py-3 text-sm font-medium tracking-wider hover:bg-gray-100 transition-colors duration-200 inline-block"
        >
          EXPLORAR COLECCIÓN
        </a>
      </div>
    </section>
  )
}
