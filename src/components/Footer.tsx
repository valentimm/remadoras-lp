import { siteContent } from '../data/siteContent'

export function Footer() {
  return (
    <footer className="site-footer">
      <p>{siteContent.entityName}</p>
      <p>{siteContent.footer.note}</p>
      <p>{siteContent.footer.photoCredit}</p>
    </footer>
  )
}
