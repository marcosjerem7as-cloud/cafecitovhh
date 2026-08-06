'use client'

import { useState } from 'react'
import { Coffee } from 'lucide-react'
import { menu } from '@/lib/menu-data'
import { Reveal } from '@/components/reveal'
import { cn } from '@/lib/utils'

export function MenuSection() {
  const [activa, setActiva] = useState(menu[0].id)
  const categoria = menu.find((c) => c.id === activa) ?? menu[0]

  return (
    <section id="menu" className="bg-secondary/40 py-24">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-gold">Nuestra carta</p>
          <h2 className="font-serif text-4xl font-bold text-primary text-balance md:text-5xl">
            Algo rico para cada momento
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground text-pretty">
            Conocé todo lo que tenemos para acompañar tus desayunos, meriendas y momentos especiales.
          </p>
        </Reveal>

        <Reveal className="mt-12">
          <div className="flex flex-wrap justify-center gap-2.5">
            {menu.map((cat) => (
              <button key={cat.id} type="button" onClick={() => setActiva(cat.id)} className={cn(
                'rounded-full px-5 py-2 text-sm font-medium transition-all duration-300',
                activa === cat.id ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20' : 'bg-card text-foreground/70 hover:bg-card hover:text-primary hover:shadow-md',
              )}>
                {cat.nombre}
              </button>
            ))}
          </div>
        </Reveal>

        <div key={categoria.id} className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categoria.productos.map((producto, i) => (
            <Reveal key={producto.nombre} delay={i * 60}>
              <article className="group flex h-full items-center gap-4 rounded-2xl border border-border/70 bg-card p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_35px_rgba(90,26,37,0.12)]">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-secondary text-primary/60 transition-colors group-hover:bg-gold group-hover:text-primary">
                  <Coffee className="h-5 w-5" />
                </span>
                <h3 className="font-serif text-lg font-bold text-primary">{producto.nombre}</h3>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14 text-center">
          <p className="text-sm text-muted-foreground">Consultanos por disponibilidad y opciones del día.</p>
        </Reveal>
      </div>
    </section>
  )
}
