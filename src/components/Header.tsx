import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'

import { NAV } from '../content'
import { cx } from '../lib/cx'
import { MenuButton } from './MenuButton'
import { MenuOverlay } from './MenuOverlay'
import { Wordmark } from './Wordmark'

/**
 * Fixed top bar. Tall enough for a proper wordmark; transparent over the home hero
 * (which leaves room for it), a solid paper bar once the page has scrolled.
 */
export function Header() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [past, setPast] = useState(false)
  useEffect(() => {
    const on = () => setPast(window.scrollY > 24)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => {
    const onOpen = () => setOpen(true)
    window.addEventListener('kln:open-menu', onOpen)
    return () => window.removeEventListener('kln:open-menu', onOpen)
  }, [])
  const clear = pathname === '/' && !past
  return (
    <>
      <header
        className={cx(
          'fixed top-0 z-50 w-full border-b transition-[background-color,border-color,backdrop-filter] duration-[var(--duration-base)]',
          clear ? 'border-transparent bg-paper/0' : 'border-line bg-paper/92 backdrop-blur-md',
        )}
      >
        <div className="container-page flex h-20 items-center justify-between gap-6">
          <Wordmark size="header" />
          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {NAV.map((n) => (
                <li key={n.to}>
                  <NavLink
                    to={n.to}
                    end
                    className={({ isActive }) =>
                      cx('inline-flex h-10 items-center rounded-full px-4 text-[14px] font-medium transition-colors hover:bg-mist', isActive && !n.to.includes('#') ? 'bg-mist text-ink' : 'text-muted hover:text-ink')
                    }
                  >
                    {n.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            <Link to="/#portfolio" className="hidden lg:mr-8 xl:mr-12 h-11 items-center gap-2 rounded-full bg-ink px-5 text-[13px] font-medium whitespace-nowrap text-paper transition-colors hover:bg-ink-2 sm:inline-flex">
              Get the portfolio
            </Link>
            <MenuButton open={open} onClick={() => setOpen(true)} className="lg:hidden" />
          </div>
        </div>
      </header>
      <MenuOverlay open={open} onClose={() => setOpen(false)} />
    </>
  )
}
