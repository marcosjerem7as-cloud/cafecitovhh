'use client'

import { useEffect, useState } from 'react'
import { X, ZoomIn } from 'lucide-react'
import { Reveal } from '@/components/reveal'

/**
 * Galería — reemplazá estas rutas por fotos reales del local en /public/images/
 */
const imagenes = [
  { src: '/images/local-1.png', alt: 'Salón de Cafecito VH con sillas de madera y lámparas de mimbre' },
  { src: '/images/local-2.png', alt: 'Rincón interior con sillas turquesa y el logo de Cafecito' },
  { src: '/images/local-6.png', alt: 'Mesa junto a la ventana con sillones verdes y plantas' },
  { src: '/images/local-3.png', alt: 'Vereda del local con mesas y toldo rayado' },
  { src: '/images/local-4.png', alt: 'Cartel colgante artesanal con una taza de café' },
  { src: '/images/local-5.png', alt: 'Pizarra en la entrada: un café siempre es una buena idea' },
]

export function Gallery() {
  const [activa, setActiva] = useState<number | null>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiva(null)
    }
    if (activa !== null) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', onKey)
    }
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [activa])

  return (
    <section id="galeria" className="bg-background py-24">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-gold">
            Galería
          </p>
          <h2 className="font-serif text-4xl font-bold text-primary text-balance md:text-5xl">
            Un vistazo a Cafecito VH
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground text-pretty">
            Momentos, sabores y rincones que hacen especial cada visita.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3">
          {imagenes.map((img, i) => (
            <Reveal key={img.src + i} delay={(i % 3) * 100} className="h-full">
              <button
                type="button"
                onClick={() => setActiva(i)}
                className="group relative block aspect-square w-full overflow-hidden rounded-2xl bg-secondary shadow-sm"
                aria-label={`Ampliar imagen: ${img.alt}`}
              >
                <img
                  src={img.src || '/placeholder.svg'}
                  alt={img.alt}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-primary/0 transition-colors duration-300 group-hover:bg-primary/40">
                  <ZoomIn className="h-8 w-8 text-[#fdf6ee] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {activa !== null && (
        <div
          className="animate-fade-in fixed inset-0 z-[60] flex items-center justify-center bg-[#2a0d13]/90 p-4 backdrop-blur-sm"
          onClick={() => setActiva(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            onClick={() => setActiva(null)}
            className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-[#fdf6ee]/10 text-[#fdf6ee] transition-colors hover:bg-[#fdf6ee]/25"
            aria-label="Cerrar"
          >
            <X className="h-6 w-6" />
          </button>
          <img
            src={imagenes[activa].src || '/placeholder.svg'}
            alt={imagenes[activa].alt}
            className="max-h-[85vh] max-w-full rounded-2xl object-contain shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  )
}
