export default function Footer() {
  const footerSections = {
    shop: [
      { name: 'Camisetas', href: '#' },
      { name: 'Sudaderas', href: '#' },
      { name: 'Accesorios', href: '#' }
    ],
    company: [
      { name: 'Sobre Nosotros', href: '#' },
      { name: 'Contacto', href: '#' },
      { name: 'Colaboraciones', href: '#' }
    ],
    support: [
      { name: 'FAQ', href: '#' },
      { name: 'Envíos', href: '#' },
      { name: 'Devoluciones', href: '#' }
    ]
  }

  return (
    <footer className="bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <h3 className="text-xl font-bold text-black tracking-wider mb-4">NO-DOS</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Ropa urbana exclusiva que define tu estilo único y auténtico.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-sm font-medium text-black mb-4 tracking-wide">TIENDA</h4>
            <ul className="space-y-2">
              {footerSections.shop.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-sm text-gray-600 hover:text-black transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-medium text-black mb-4 tracking-wide">EMPRESA</h4>
            <ul className="space-y-2">
              {footerSections.company.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-sm text-gray-600 hover:text-black transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-sm font-medium text-black mb-4 tracking-wide">SOPORTE</h4>
            <ul className="space-y-2">
              {footerSections.support.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-sm text-gray-600 hover:text-black transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-100 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-600 mb-4 md:mb-0">
            © 2025 NO-DOS. Todos los derechos reservados.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="text-sm text-gray-600 hover:text-black transition-colors">
              Instagram
            </a>
            <a href="#" className="text-sm text-gray-600 hover:text-black transition-colors">
              TikTok
            </a>
            <a href="#" className="text-sm text-gray-600 hover:text-black transition-colors">
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
