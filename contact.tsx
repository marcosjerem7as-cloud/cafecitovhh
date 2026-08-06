'use client'

import { useState, type FormEvent } from 'react'
import { Mail, MessageCircle, Send, User } from 'lucide-react'
import { InstagramIcon } from '@/components/icons'
import { Reveal } from '@/components/reveal'

const WHATSAPP_NUMERO = '5492336496243' // 2336 49-6243
const INSTAGRAM_USER = 'cafecitovh'

export function Contact() {
  const [enviado, setEnviado] = useState(false)
  const [form, setForm] = useState({ nombre: '', email: '', mensaje: '' })

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    // Abre WhatsApp con el mensaje prellenado
    const texto = `Hola Cafecito VH! Soy ${form.nombre}. ${form.mensaje}`
    window.open(
      `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(texto)}`,
      '_blank',
    )
    setEnviado(true)
    setTimeout(() => setEnviado(false), 4000)
  }

  return (
    <section id="contacto" className="bg-background py-24">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-gold">
            Contacto
          </p>
          <h2 className="font-serif text-4xl font-bold text-primary text-balance md:text-5xl">
            Escribinos
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground text-pretty">
            ¿Querés hacer una reserva o una consulta? Estamos para ayudarte.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {/* Datos de contacto */}
          <Reveal className="flex flex-col gap-5">
            <a
              href={`https://wa.me/${WHATSAPP_NUMERO}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-2xl border border-border/70 bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-lg"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <MessageCircle className="h-6 w-6" />
              </span>
              <span>
                <span className="block text-sm font-medium text-muted-foreground">WhatsApp</span>
                <span className="block font-serif text-lg font-bold text-primary">
                  2336 49-6243
                </span>
              </span>
            </a>

            <a
              href={`https://instagram.com/${INSTAGRAM_USER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-2xl border border-border/70 bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-lg"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <InstagramIcon className="h-6 w-6" />
              </span>
              <span>
                <span className="block text-sm font-medium text-muted-foreground">Instagram</span>
                <span className="block font-serif text-lg font-bold text-primary">
                  @cafecitovh
                </span>
              </span>
            </a>

            {/* Mapa — ubicación real de Cafecito VH */}
            <a
              href="https://maps.app.goo.gl/2f2dequuoKC9kCjG8"
              target="_blank"
              rel="noopener noreferrer"
              className="block overflow-hidden rounded-2xl border border-border/70 bg-card shadow-sm transition-all duration-300 hover:border-gold/60 hover:shadow-lg"
            >
              <div className="border-b border-border/70 px-6 py-4">
                <p className="font-serif text-lg font-bold text-primary">¿Dónde estamos?</p>
                <p className="text-sm text-muted-foreground">
                  Rivadavia 45, Villa Huidobro, Córdoba
                </p>
              </div>
              <iframe
                title="Ubicación de Cafecito VH en Google Maps"
                src="https://www.google.com/maps?q=Cafecito,+Rivadavia+45,+X6275+Villa+Huidobro,+C%C3%B3rdoba&output=embed"
                width="100%"
                height="240"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="pointer-events-none block w-full"
              />
            </a>
          </Reveal>

          {/* Formulario */}
          <Reveal delay={120}>
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-border/70 bg-card p-8 shadow-sm"
            >
              <div className="space-y-5">
                <div>
                  <label htmlFor="nombre" className="mb-1.5 block text-sm font-medium text-foreground">
                    Nombre
                  </label>
                  <div className="relative">
                    <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <input
                      id="nombre"
                      type="text"
                      required
                      value={form.nombre}
                      onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                      placeholder="Tu nombre"
                      className="w-full rounded-xl border border-input bg-background py-3 pl-10 pr-4 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-foreground">
                    Email
                  </label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <input
                      id="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="tu@email.com"
                      className="w-full rounded-xl border border-input bg-background py-3 pl-10 pr-4 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="mensaje" className="mb-1.5 block text-sm font-medium text-foreground">
                    Mensaje
                  </label>
                  <textarea
                    id="mensaje"
                    required
                    rows={4}
                    value={form.mensaje}
                    onChange={(e) => setForm({ ...form, mensaje: e.target.value })}
                    placeholder="Contanos en qué podemos ayudarte..."
                    className="w-full resize-none rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </div>

                <button
                  type="submit"
                  className="group flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent"
                >
                  <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  Enviar
                </button>

                {enviado && (
                  <p className="animate-fade-in text-center text-sm font-medium text-accent">
                    ¡Gracias! Te redirigimos a WhatsApp para completar el envío.
                  </p>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
