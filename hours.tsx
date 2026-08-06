import { Clock, Gift, Send } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const horarios = [
  { icon: Send, dias: 'Martes a jueves', horario: 'Envíos por la mañana', detalle: 'Envíos' },
  { icon: Gift, dias: 'Todos los días', horario: 'Desayunos sorpresa', detalle: 'Momentos especiales' },
]

export function Hours() {
  return (
    <section id="horarios" className="relative overflow-hidden bg-primary py-24 text-primary-foreground">
      <div className="mx-auto max-w-5xl px-5 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-3 flex items-center justify-center gap-2 text-sm font-semibold uppercase tracking-[0.3em] text-gold"><Clock className="h-4 w-4" />Horarios y servicios</p>
          <h2 className="font-serif text-4xl font-bold text-balance md:text-5xl">Estamos para acompañarte</h2>
          <p className="mt-5 text-lg leading-relaxed text-primary-foreground/80 text-pretty">También preparamos opciones especiales para sorprender y compartir.</p>
        </Reveal>
        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {horarios.map((item, i) => (
            <Reveal key={item.dias} delay={i * 120}>
              <div className="group h-full rounded-2xl border border-gold/25 bg-[#fdf6ee]/5 p-8 text-center backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/50 hover:bg-[#fdf6ee]/10">
                <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-gold text-[#3a1119]"><item.icon className="h-7 w-7" /></div>
                <p className="text-sm font-semibold uppercase tracking-wide text-gold">{item.detalle}</p>
                <h3 className="mt-2 font-serif text-2xl font-bold">{item.dias}</h3>
                <p className="mt-2 text-lg text-primary-foreground/90">{item.horario}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
