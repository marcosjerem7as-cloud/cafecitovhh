import { Quote, Star } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const opiniones = [
  {
    texto: 'Excelente atención y un ambiente muy agradable.',
    autor: 'Cliente feliz',
  },
  {
    texto: 'El café y las tortas son espectaculares.',
    autor: 'Cliente feliz',
  },
  {
    texto: 'Un lugar perfecto para compartir una merienda.',
    autor: 'Cliente feliz',
  },
]

export function Reviews() {
  return (
    <section className="bg-secondary/40 py-24">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-gold">
            Opiniones
          </p>
          <h2 className="font-serif text-4xl font-bold text-primary text-balance md:text-5xl">
            Lo que dicen nuestros clientes
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {opiniones.map((op, i) => (
            <Reveal key={i} delay={i * 120}>
              <figure className="relative h-full rounded-2xl border border-border/70 bg-card p-8 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_45px_rgba(90,26,37,0.1)]">
                <Quote className="absolute right-6 top-6 h-8 w-8 text-gold/40" />
                <div className="flex gap-1 text-gold" aria-label="5 de 5 estrellas">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="h-5 w-5 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-4 font-serif text-lg leading-relaxed text-foreground text-pretty">
                  “{op.texto}”
                </blockquote>
                <figcaption className="mt-5 text-sm font-semibold text-accent">
                  — {op.autor}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
