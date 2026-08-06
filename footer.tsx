import { Clock, Coffee, MessageCircle } from 'lucide-react'
import { InstagramIcon } from '@/components/icons'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-[#2a0d13] text-[#fdf6ee]">
      <div className="mx-auto max-w-6xl px-5 py-16 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <a href="#inicio" className="flex items-center gap-2 font-serif text-2xl font-bold"><span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold text-[#3a1119]"><Coffee className="h-5 w-5" /></span>Cafecito VH</a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#fdf6ee]/70">El lugar ideal para compartir un buen café, desayunos, meriendas y momentos especiales.</p>
          </div>
          <div>
            <h3 className="font-serif text-lg font-bold text-gold">Enlaces</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><a href="https://instagram.com/cafecitovh" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-[#fdf6ee]/75 transition-colors hover:text-gold"><InstagramIcon className="h-4 w-4" />@cafecitovh</a></li>
              <li><a href="https://wa.me/5492336496243" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-[#fdf6ee]/75 transition-colors hover:text-gold"><MessageCircle className="h-4 w-4" />2336 49-6243</a></li>
            </ul>
          </div>
          <div>
            <h3 className="flex items-center gap-2 font-serif text-lg font-bold text-gold"><Clock className="h-4 w-4" />Horarios y servicios</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#fdf6ee]/75">
              <li><span className="block font-medium text-[#fdf6ee]">Martes a jueves</span>Envíos por la mañana</li>
              <li><span className="block font-medium text-[#fdf6ee]">Desayunos sorpresa</span>Consultanos para armar el tuyo</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-[#fdf6ee]/15 pt-6 text-center text-sm text-[#fdf6ee]/60">
          <p>Copyright &copy; {year} Cafecito VH. Todos los derechos reservados.</p>
          <p className="mt-2">Página realizada por <a href="https://marcos-fernandez.vercel.app/#inicio" target="_blank" rel="noopener noreferrer" className="font-medium text-gold transition-colors hover:text-[#fdf6ee]">Marcos Fernandez</a></p>
        </div>
      </div>
    </footer>
  )
}
