import { Zap, Users, Award, Truck, Heart, Star } from 'lucide-react'

const features = [
  {
    icon: Zap,
    title: "Edición Limitada",
    description: "Cada pieza es única. Solo producimos cantidades limitadas para mantener la exclusividad."
  },
  {
    icon: Star,
    title: "Estilo Único",
    description: "Diseños originales inspirados en la cultura urbana y el arte callejero contemporáneo."
  },
  {
    icon: Users,
    title: "Comunidad",
    description: "Únete a una comunidad de jóvenes que comparten la pasión por el streetwear auténtico."
  },
  {
    icon: Award,
    title: "Calidad Premium",
    description: "Materiales de alta calidad y acabados perfectos en cada prenda que creamos."
  },
  {
    icon: Heart,
    title: "Inspiración Urbana",
    description: "Cada diseño nace de las calles, la música y la cultura que nos rodea."
  },
  {
    icon: Truck,
    title: "Envíos Nacionales",
    description: "Llevamos tu estilo a cualquier parte del país con envíos rápidos y seguros."
  }
]

export default function WhyNoDos() {
  return (
    <section id="historia" className="py-20 bg-[#ECE8DE]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            ¿Por qué NO-DOS?
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Somos más que una marca de ropa. Somos un movimiento que celebra la individualidad, 
            la creatividad y la autenticidad en cada prenda.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="flex items-center mb-4">
                <div className="bg-[#55171A] p-3 rounded-lg mr-4">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">{feature.title}</h3>
              </div>
              <p className="text-slate-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Community Highlight */}
        <div className="bg-[#55171A] rounded-3xl p-8 lg:p-12 text-center">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold text-white mb-6">
              Únete a la Revolución NO-DOS
            </h3>
            <p className="text-xl text-gray-200 mb-8">
              Más de 1,000 jóvenes ya forman parte de nuestra comunidad. 
              Cada día creamos nuevas historias, nuevos estilos, nuevas formas de expresión.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <div className="text-3xl font-bold text-white">1,000+</div>
                <div className="text-gray-200">Miembros Activos</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <div className="text-3xl font-bold text-white">50+</div>
                <div className="text-gray-200">Diseños Únicos</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <div className="text-3xl font-bold text-white">100%</div>
                <div className="text-gray-200">Satisfacción</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
