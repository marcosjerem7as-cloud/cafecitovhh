import { ArrowRight, MessageCircle } from 'lucide-react'

export function Hero() {
  return (
    <section id="inicio" className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img src="/images/hero-cafecito-vh.jpeg" alt="Fachada de Cafecito VH" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#3a1119]/80 via-[#3a1119]/55 to-[#3a1119]/85" />
      </div>
      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
        <p className="animate-fade-in mb-5 text-sm font-semibold uppercase tracking-[0.35em] text-gold">Café · Desayunos · Meriendas</p>
        <h1 className="animate-fade-up font-serif text-5xl font-bold leading-tight text-[#fdf6ee] text-balance sm:text-6xl md:text-7xl">Cafecito VH</h1>
        <p className="animate-fade-up mt-6 text-lg leading-relaxed text-[#fdf6ee]/90 text-pretty md:text-xl" style={{ animationDelay: '0.15s' }}>
          El lugar ideal para compartir un buen café, desayunos, meriendas y momentos especiales.
        </p>
        <div className="animate-fade-up mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row" style={{ animationDelay: '0.3s' }}>
          <a href="#menu" className="group inline-flex items-center gap-2 rounded-full bg-gold px-8 py-3.5 text-sm font-semibold text-[#3a1119] shadow-xl shadow-black/20 transition-all duration-300 hover:-translate-y-0.5 hover:brightness-105">
            Ver carta <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a href="#contacto" className="inline-flex items-center gap-2 rounded-full border border-[#fdf6ee]/40 bg-[#fdf6ee]/10 px-8 py-3.5 text-sm font-semibold text-[#fdf6ee] backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#fdf6ee]/20">
            <MessageCircle className="h-4 w-4" /> Contactanos
          </a>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"><div className="flex h-10 w-6 items-start justify-center rounded-full border-2 border-[#fdf6ee]/50 p-1.5"><span className="h-2 w-1 animate-bounce rounded-full bg-[#fdf6ee]/80" /></div></div>
    </section>
  )
}
