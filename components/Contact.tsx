"use client"

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { MapPin, Phone, Mail, Instagram, MessageCircle } from 'lucide-react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log('Form submitted:', formData)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <section id="contacto" className="py-20 bg-[#ECE8DE]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">
            Conecta con NO-DOS
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            ¿Tienes preguntas? ¿Quieres colaborar? ¿Necesitas ayuda con tu pedido? 
            Estamos aquí para ti.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-6">
                Información de Contacto
              </h3>
              
              <div className="space-y-6">
                <div className="flex items-center">
                  <div className="bg-[#55171A] p-3 rounded-lg mr-4">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="font-semibold text-slate-900">Teléfono</div>
                    <a href="tel:+573001234567" className="text-slate-600 hover:text-[#55171A] transition-colors">
                      +57 300 123 4567
                    </a>
                  </div>
                </div>

                <div className="flex items-center">
                  <div className="bg-[#55171A] p-3 rounded-lg mr-4">
                    <MessageCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="font-semibold text-slate-900">WhatsApp</div>
                    <a href="https://wa.me/573001234567" className="text-slate-600 hover:text-[#55171A] transition-colors">
                      +57 300 123 4567
                    </a>
                  </div>
                </div>

                <div className="flex items-center">
                  <div className="bg-[#55171A] p-3 rounded-lg mr-4">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="font-semibold text-slate-900">Email</div>
                    <a href="mailto:hola@no-dos.com" className="text-slate-600 hover:text-[#55171A] transition-colors">
                      hola@no-dos.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center">
                  <div className="bg-[#55171A] p-3 rounded-lg mr-4">
                    <Instagram className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="font-semibold text-slate-900">Instagram</div>
                    <a href="https://instagram.com/no_dos_official" className="text-slate-600 hover:text-[#55171A] transition-colors">
                      @no_dos_official
                    </a>
                  </div>
                </div>

                <div className="flex items-center">
                  <div className="bg-[#55171A] p-3 rounded-lg mr-4">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="font-semibold text-slate-900">Ubicación</div>
                    <div className="text-slate-600">
                      Bogotá, Colombia<br />
                      Zona Rosa, Chapinero
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <h4 className="text-xl font-bold text-slate-900 mb-4">Horarios de Atención</h4>
              <div className="space-y-2 text-slate-600">
                <div className="flex justify-between">
                  <span>Lunes - Viernes:</span>
                  <span>9:00 AM - 7:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sábados:</span>
                  <span>10:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Domingos:</span>
                  <span>12:00 PM - 5:00 PM</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <h3 className="text-2xl font-bold text-slate-900 mb-6">
              Envíanos un Mensaje
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">
                  Nombre Completo
                </label>
                <Input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full border-gray-300 focus:border-[#55171A] focus:ring-[#55171A]"
                  placeholder="Tu nombre completo"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">
                  Email
                </label>
                <Input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full border-gray-300 focus:border-[#55171A] focus:ring-[#55171A]"
                  placeholder="tu@email.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">
                  Mensaje
                </label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full border-gray-300 focus:border-[#55171A] focus:ring-[#55171A]"
                  placeholder="Cuéntanos en qué podemos ayudarte..."
                />
              </div>

              <Button 
                type="submit"
                className="w-full bg-[#55171A] hover:bg-[#A95158] text-white py-3 text-lg font-semibold transition-colors duration-200"
              >
                Enviar Mensaje
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
