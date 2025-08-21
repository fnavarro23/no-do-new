import { Star } from 'lucide-react'

const testimonials = [
  {
    id: 1,
    name: "Carlos Mendoza",
    image: "/young-man-streetwear.png",
    quote: "NO-DOS eleva mi estilo a otro nivel. Cada prenda es una obra de arte.",
    rating: 5
  },
  {
    id: 2,
    name: "María González",
    image: "/young-woman-urban.png",
    quote: "La calidad es increíble y el diseño es único. Me encanta ser parte de esta comunidad.",
    rating: 5
  },
  {
    id: 3,
    name: "Andrés Ruiz",
    image: "/young-man-street-fashion.png",
    quote: "Desde que uso NO-DOS, mi confianza se disparó. Es más que ropa, es identidad.",
    rating: 5
  }
]

export default function Testimonials() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            Nuestra Comunidad
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Escucha lo que dicen los miembros de la familia NO-DOS sobre su experiencia con nosotros.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div 
              key={testimonial.id}
              className="bg-gray-50 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              {/* Rating */}
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-slate-700 text-lg mb-6 italic">
                "{testimonial.quote}"
              </blockquote>

              {/* Author */}
              <div className="flex items-center">
                <img
                  src={testimonial.image || "/placeholder.svg"}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover mr-4"
                />
                <div>
                  <div className="font-semibold text-slate-900">{testimonial.name}</div>
                  <div className="text-sm text-slate-600">Cliente NO-DOS</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Community CTA */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-[#55171A] to-[#A95158] rounded-3xl p-8 lg:p-12">
            <h3 className="text-3xl font-bold text-white mb-4">
              ¿Listo para unirte?
            </h3>
            <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
              Sé parte de una comunidad que valora la autenticidad, la creatividad y el estilo único.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-[#55171A] px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200">
                Explorar Colección
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-[#55171A] transition-all duration-200">
                Seguir en Instagram
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
