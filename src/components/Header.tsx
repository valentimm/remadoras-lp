import { useEffect, useState } from 'react'
import { siteContent } from '../data/siteContent'

const links = [
  ...siteContent.chapters.map((chapter) => ({
    href: `#${chapter.id}`,
    label: chapter.navLabel,
  })),
  { href: '#galeria', label: 'Galeria' },
  { href: '#contato', label: 'Contato' },
]

export function Header() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className={`site-header ${solid || open ? 'is-solid' : ''}`}>
      <a className="skip-link" href="#conteudo">
        Ir para o conteúdo
      </a>
      <div className="site-header__inner">
        <a className="brand" href="#abertura" onClick={() => setOpen(false)}>
          <span className="brand__mark" aria-hidden="true" />
          <span>{siteContent.entityShortName}</span>
        </a>
        <nav className="site-nav" aria-label="Capítulos">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? 'Fechar' : 'Menu'}
        </button>
      </div>
      {open ? (
        <nav id="menu-mobile" className="mobile-nav" aria-label="Capítulos no celular">
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>
      ) : null}
    </header>
  )
}
