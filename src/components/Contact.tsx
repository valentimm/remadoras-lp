import { Mail, MapPin, MessageCircle } from 'lucide-react'
import { siteContent } from '../data/siteContent'
import { assetUrl } from '../lib/assets'

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="12" cy="12" r="3.6" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" />
    </svg>
  )
}

const icons = {
  instagram: InstagramIcon,
  whatsapp: MessageCircle,
  email: Mail,
  local: MapPin,
} as const

export function Contact() {
  const { contact } = siteContent
  const whatsapp = contact.items.find((item) => item.id === 'whatsapp')

  return (
    <section id="contato" className="contact">
      <img
        className="contact__photo"
        src={assetUrl(contact.image)}
        alt={contact.imageAlt}
        width={2400}
        height={1600}
        loading="lazy"
        decoding="async"
      />
      <div className="contact__veil" />
      <div className="contact__content">
        <p className="kicker">{contact.kicker}</p>
        <h2>{contact.title}</h2>
        <p className="contact__body">{contact.body}</p>
        {whatsapp ? (
          <a className="contact__cta" href={whatsapp.href} target="_blank" rel="noreferrer">
            {contact.ctaLabel}
          </a>
        ) : null}
        <ul className="contact__list">
          {contact.items.map((item) => {
            const Icon = icons[item.id]
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  target={item.id === 'email' ? undefined : '_blank'}
                  rel={item.id === 'email' ? undefined : 'noreferrer'}
                >
                  <Icon />
                  <span>
                    <small>
                      {item.label}
                      {item.placeholder ? ' · placeholder' : ''}
                    </small>
                    <strong>{item.value}</strong>
                  </span>
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
