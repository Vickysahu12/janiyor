import { Link } from 'react-router'
import { site } from '../../config/site'
import { cn } from '../../lib/cn'

// The client's logo (public/brand): the dusty-rose J with its sprig beside the "Janniyor"
export function Logo({ className, light, link = true }) {
  const mark = (
    <span className={cn('relative inline-flex items-center gap-2', className)}>
      <img src={light ? "/brand/kaarvya-light.png" : "/brand/kaarvya.png"} alt={site.name} width={1692} height={624} draggable={false} className="h-12 w-auto lg:h-14" />
    </span>
  )
  if (!link) return <span aria-label={site.name}>{mark}</span>
  return (
    <Link to="/" aria-label={`${site.name} home`} className="press inline-block">
      {mark}
    </Link>
  )
}
