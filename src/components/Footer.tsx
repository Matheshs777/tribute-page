import { useEffect, useMemo, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { scrollToTarget } from '../hooks/useSmoothScroll'
import { CAREER_CHAPTERS } from '../data/career'
import { MOMENTS } from '../data/moments'
import { CAREER_GOALS_DATE } from '../data/stats'
import { MODEL_CREDITS, STADIUM_CREDIT, TRAINING_CREDIT, TUNNEL_CREDIT } from '../data/credits'
import {
  DATA_SOURCES,
  DISCLAIMER,
  OFFICIAL_LINKS,
  TROPHY_VERIFIED_DATE,
  VERIFIED_DATE,
  type ImageCredit,
} from '../data/site'
import { ArrowUpRight } from './ui/Icons'
import { GoalTracker } from './GoalTracker'

gsap.registerPlugin(ScrollTrigger)

const CREATOR_SOCIAL_LINKS = [
  {
    name: 'Instagram',
    href: 'https://instagram.com/REPLACE_ME',
    path: 'M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077',
  },
  {
    name: 'X',
    href: 'https://x.com/REPLACE_ME',
    path: 'M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z',
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/REPLACE_ME',
    path: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.85-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.353V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
  },
  {
    name: 'GitHub',
    href: 'https://github.com/REPLACE_ME',
    path: 'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12',
  },
  {
    name: 'YouTube',
    href: 'https://youtube.com/@REPLACE_ME',
    path: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z',
  },
]

function CreatorCreditRow() {
  const rowRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const row = rowRef.current
    if (reduced || !row) return

    const text = row.querySelector<HTMLElement>('.creator-credit-text')
    const name = row.querySelector<HTMLElement>('.creator-credit-name')
    const icons = row.querySelectorAll<HTMLElement>('.creator-social-link')
    if (!text || !name || !icons.length) return

    const context = gsap.context(() => {
      gsap
        .timeline({
          scrollTrigger: { trigger: row, start: 'top 90%', once: true },
        })
        .from(text, {
          autoAlpha: 0,
          y: 12,
          duration: 0.6,
          ease: 'power2.out',
        })
        .from(
          icons,
          {
            autoAlpha: 0,
            y: 10,
            duration: 0.4,
            stagger: 0.08,
            ease: 'power2.out',
          },
          '-=0.2',
        )

      gsap.to(name, {
        backgroundPosition: '0% 50%',
        duration: 1.2,
        ease: 'none',
        repeat: -1,
        repeatDelay: 2.4,
        scrollTrigger: { trigger: row, start: 'top 90%' },
      })
    }, row)

    return () => context.revert()
  }, [reduced])

  return (
    <div className="creator-credit" ref={rowRef}>
      <p className="creator-credit-text">
        DESIGNED &amp; BUILT BY{' '}
        <a
          className="creator-credit-name"
          href="https://mathesh-mech.vercel.app"
          target="_blank"
          rel="noopener noreferrer"
        >
          MATHESH
        </a>
      </p>
      <nav className="creator-socials" aria-label="Mathesh's social links">
        {CREATOR_SOCIAL_LINKS.map(({ name, href, path }) => (
          <a
            className="creator-social-link"
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Mathesh on ${name}`}
            key={name}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d={path} />
            </svg>
          </a>
        ))}
      </nav>
    </div>
  )
}

export function Footer() {
  const reduced = useReducedMotion()

  const credits = useMemo(() => {
    const unique = new Map<string, ImageCredit>()
    const all = [
      ...CAREER_CHAPTERS.map((chapter) => chapter.imageCredit),
      ...MOMENTS.map((moment) => moment.imageCredit),
      TRAINING_CREDIT,
      TUNNEL_CREDIT,
      STADIUM_CREDIT,
    ]
    all.forEach((credit) => unique.set(credit.sourceUrl, credit))
    return Array.from(unique.values())
  }, [])

  const replayIntro = () => {
    window.sessionStorage.removeItem('cr7-intro-seen-v1')
    window.scrollTo({ top: 0, behavior: 'auto' })
    window.location.reload()
  }

  return (
    <footer id="continues" className="closing" aria-labelledby="closing-title">
      <div className="closing-bg" aria-hidden="true">
        <img
          src="/assets/images/stadium-floodlights.webp"
          alt=""
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="closing-shade" aria-hidden="true" />
      <div className="closing-grid-pattern" aria-hidden="true" />

      <div className="container closing-inner">
        <div className="closing-top">
          <p className="eyebrow">
            <span className="status-dot" aria-hidden="true" />
            08 · The Legacy
          </p>
          <p className="closing-top-note">Madeira → the world</p>
        </div>

        <h2 id="closing-title" className="closing-title display">
          <span>The legend</span>
          <span className="closing-title-outline">continues.</span>
        </h2>

        <div className="closing-main">
          <GoalTracker />

          <div className="closing-links">
            <p className="eyebrow">Follow the official record</p>
            <ul>
              {OFFICIAL_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} target="_blank" rel="noreferrer noopener">
                    {link.label}
                    <ArrowUpRight className="icon-sm" />
                  </a>
                </li>
              ))}
            </ul>
            <p className="closing-links-note">
              Links point to Cristiano Ronaldo’s official channels. This tribute is
              independent and is not hosted by any of them.
            </p>
          </div>
        </div>

        <div className="closing-details">
          <details>
            <summary>
              <span>Sources, photography &amp; disclaimer</span>
              <span className="closing-details-hint">Open the archive</span>
            </summary>
            <div className="closing-details-body">
              <div>
                <h3 className="eyebrow">Data sources</h3>
                <ul className="source-list">
                  {DATA_SOURCES.map((source) => (
                    <li key={source.href}>
                      <a href={source.href} target="_blank" rel="noreferrer noopener">
                        {source.label}
                        <ArrowUpRight className="icon-xs" />
                      </a>
                      <p>{source.note}</p>
                    </li>
                  ))}
                </ul>
                <p className="closing-verified">
                  Career statistics dated {VERIFIED_DATE}; goal figure dated{' '}
                  {CAREER_GOALS_DATE}. Trophy totals verified {TROPHY_VERIFIED_DATE}.
                </p>
              </div>

              <div>
                <h3 className="eyebrow">Photography</h3>
                <p className="closing-small">
                  All photographs are used under the licences below and credited in the
                  interface. Follow a link for the original file and licence deed.
                </p>
                <ul className="credit-list">
                  {credits.map((credit) => (
                    <li key={credit.sourceUrl}>
                      <a
                        href={credit.sourceUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                      >
                        {credit.artist}
                      </a>
                      <span>
                        {credit.license} · {credit.source}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="eyebrow">3D models</h3>
                <p className="closing-small">
                  Community-made models hosted on Sketchfab and used under CC BY 4.0. The
                  athlete model is fully rigged; its jump, celebration and landing are posed
                  in code from the deform skeleton, with the original Portugal kit, boots
                  and face textures preserved.
                </p>
                <ul className="credit-list">
                  {MODEL_CREDITS.map((credit) => (
                    <li key={credit.sourceUrl}>
                      <a
                        href={credit.sourceUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                      >
                        {credit.title} · {credit.artist}
                      </a>
                      <span>
                        {credit.role} ·{' '}
                        <a href={credit.licenseUrl} target="_blank" rel="noreferrer noopener">
                          {credit.license}
                        </a>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="eyebrow">Method &amp; disclaimer</h3>
                <p className="closing-disclaimer">{DISCLAIMER}</p>
                <p className="closing-small">
                  The athlete figure is a community CC BY 4.0 model credited above, staged
                  and posed entirely in code from its own deform skeleton. The Ballon d’Or
                  exhibit uses a second credited community model; every other trophy form is
                  an original abstract interpretation. Audio is synthesised in the browser
                  and plays only after a user action.
                </p>
              </div>
            </div>
          </details>
        </div>

        <div className="closing-foot">
          <div className="closing-brand">
            <span className="display">CR7</span>
            <span>The Legend · An independent tribute</span>
          </div>

          <p className="closing-disclaimer-short">
            This is an independent fan-made tribute website. It is not affiliated with or
            endorsed by Cristiano Ronaldo or any football club.
          </p>

          <div className="closing-actions">
            {!reduced ? (
              <button type="button" className="text-button" onClick={replayIntro}>
                Replay intro
              </button>
            ) : null}
            <button
              type="button"
              className="text-button"
              onClick={() => scrollToTarget(0)}
            >
              Back to top ↑
            </button>
          </div>
        </div>

        <div className="closing-signature">
          <span>© 2026 CR7 — The Legend</span>
          <span>Greatness is earned.</span>
          <span>Built as a fan project.</span>
        </div>

        <CreatorCreditRow />
      </div>
    </footer>
  )
}
