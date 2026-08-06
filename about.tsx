import { Heart, Leaf, Users } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const valores = [
  {
    icon: Heart,
    titulo: 'Ambiente cálido',
    texto: 'Un espacio acogedor pensado para que te sientas como en casa.',
  },
  {
    icon: Leaf,
    titulo: 'Productos artesanales',
    texto: 'Elaboraciones caseras y frescas, hechas con dedicación.',
  },
  {
    icon: Users,
    titulo: 'Momentos para compartir',
    texto: 'El lugar perfecto para reencontrarte con quienes querés.',
  },
]

export function About() {
  return (
    <section id="nosotros" className="bg-background py-24">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-gold">
            Nosotros
          </p>
          <h2 className="font-serif text-4xl font-bold text-primary text-balance md:text-5xl">
            Un lugar para disfrutar
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground text-pretty">
            Cafecito VH nació con la idea de crear un espacio cálido donde cada visitante
            pueda disfrutar de un excelente café acompañado de deliciosos desayunos,
            meriendas y productos artesanales, en un ambiente familiar y acogedor.
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Un proyecto creado con amor por{' '}
            <span className="font-semibold text-accent">Sonia Sole</span> y{' '}
            <span className="font-semibold text-accent">Meli</span>.
          </p>
        </Reveal>

        <Reveal delay={120} className="mt-14">
          <div className="relative overflow-hidden rounded-3xl shadow-[0_25px_60px_rgba(90,26,37,0.18)]">
            <img
              src="/images/local-2.png"
              alt="Interior de Cafecito VH con sillas turquesa y el logo del local"
              className="h-[300px] w-full object-cover md:h-[440px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#3a1119]/40 to-transparent" />
          </div>
        </Reveal>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {valores.map((valor, i) => (
            <Reveal key={valor.titulo} delay={i * 120}>
              <article className="group h-full rounded-2xl border border-border/70 bg-card p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/60 hover:shadow-[0_20px_40px_rgba(90,26,37,0.1)]">
                <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-secondary text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                  <valor.icon className="h-6 w-6" />
                </div>
                <h3 className="font-serif text-xl font-bold text-primary">{valor.titulo}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {valor.texto}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
