import assert from 'node:assert/strict'
import { access } from 'node:fs/promises'
import { after, before, test } from 'node:test'
import { URL } from 'node:url'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'

let server
let App
let PortfolioPage

before(async () => {
  server = await createServer({
    configFile: false,
    server: { middlewareMode: true, ws: false, watch: null },
    appType: 'custom',
  })
  const appModule = await server.ssrLoadModule('/src/app/App.tsx')
  const portfolioModule = await server.ssrLoadModule(
    '/src/features/portfolio/PortfolioPage.tsx',
  )
  App = appModule.App
  PortfolioPage = portfolioModule.PortfolioPage
})

after(async () => {
  await server?.close()
})

test('the initial page is Spanish and the dark theme toggle is off', () => {
  const html = renderToStaticMarkup(createElement(App))
  assert.match(html, /Saltar al contenido/)
  assert.match(html, /Gran Canaria, España/)
  assert.match(
    html,
    /<button(?=[^>]*aria-label="Tema oscuro")(?=[^>]*aria-pressed="false")/,
  )
})

test('the English dark view exposes localized navigation, destinations and control state', () => {
  const html = renderToStaticMarkup(
    createElement(PortfolioPage, { locale: 'en', dark: true }),
  )

  assert.match(html, /aria-label="Main navigation"/)
  assert.match(
    html,
    /<button(?=[^>]*aria-label="Dark theme")(?=[^>]*aria-pressed="true")/,
  )
  assert.match(html, /aria-label="ES · Switch to Spanish"/)
  for (const id of ['main', 'projects', 'background', 'contact', 'top']) {
    assert.ok(html.includes(`href="#${id}"`))
    assert.ok(html.includes(`id="${id}"`))
  }
  assert.match(html, /Match predictions/)
  assert.match(
    html,
    /Bookings · The assistant uses the café’s context to respond to booking requests/,
  )
})

for (const locale of ['es', 'en']) {
  test(`project cards link to the canonical repositories in ${locale}`, () => {
    const html = renderToStaticMarkup(createElement(PortfolioPage, { locale }))
    const projectLinks = Array.from(
      html.matchAll(/<article\b[^>]*>.*?<\/article>/g),
    )
      .flatMap(([article]) =>
        Array.from(
          article.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g),
          ([, href]) => href,
        ),
      )
      .filter((href) => href.startsWith('https://github.com/'))

    assert.deepEqual(projectLinks, [
      'https://github.com/Alecobr4/PitchIQ_',
      'https://github.com/Alecobr4/bot-cafeteria',
    ])
    const contactLinks = [
      ...html.matchAll(/data-channel="([^"]+)" href="([^"]+)"/g),
    ]
    assert.deepEqual(
      contactLinks.map(([, channel, href]) => [channel, href]),
      [
        ['github', 'https://github.com/Alecobr4'],
        ['linkedin', 'https://www.linkedin.com/in/alejandrosantanamorera'],
        ['email', 'mailto:alesantamorera@gmail.com'],
        ['resume', `/cv/cv-${locale}.pdf`],
      ],
    )
    assert.doesNotMatch(
      html,
      /CV pendiente de publicación|Résumé pending publication/,
    )
    const emailLink = html.match(/<a\b[^>]*data-channel="email"[^>]*>/)?.[0]
    assert.ok(emailLink)
    assert.doesNotMatch(emailLink, /\btarget=/)
    const copyLabel =
      locale === 'es' ? 'Copiar dirección de correo' : 'Copy email address'
    assert.ok(html.includes(`aria-label="${copyLabel}"`))
    assert.match(html, /class="copy-email-feedback" role="status"/)
  })

  test(`the presentation and contact links download the ${locale} résumé`, () => {
    const html = renderToStaticMarkup(createElement(PortfolioPage, { locale }))
    const downloadLinks = html.match(/<a\b[^>]*\bdownload=""[^>]*>/g) ?? []

    assert.equal(downloadLinks.length, 2)
    assert.match(downloadLinks[0], /class="profile-action"/)
    assert.match(downloadLinks[1], /data-channel="resume"/)
    for (const link of downloadLinks) {
      assert.ok(link.includes(`href="/cv/cv-${locale}.pdf"`))
    }
  })
}

test('project galleries use the seven supplied screenshots and omit the news capture', async () => {
  const { projects } = await server.ssrLoadModule('/src/data/portfolio.ts')
  const [pitchiq, cafeteria] = projects.map((project) =>
    project.screenshots.map((screenshot) => screenshot.src),
  )

  assert.deepEqual(pitchiq, [
    'projects/pitchiq/match-predictions.png.png',
    'projects/pitchiq/fixture-browser.png.png',
    'projects/pitchiq/team-statistics.png.png',
    'projects/pitchiq/player-statistics.png.png',
    'projects/pitchiq/pitchiq-bot.png.png',
  ])
  assert.deepEqual(cafeteria, [
    'projects/bot-cafeteria/bot2.png',
    'projects/bot-cafeteria/bot1.png',
  ])
  await Promise.all(
    [...pitchiq, ...cafeteria].map((src) =>
      access(new URL(`../public/${src}`, import.meta.url)),
    ),
  )

  const html = renderToStaticMarkup(
    createElement(PortfolioPage, { locale: 'es' }),
  )
  assert.match(html, /aria-label="01 · Predicciones de partido"/)
  assert.match(html, /aria-label="05 · Asistente de PitchIQ"/)
  assert.match(
    html,
    /Reservas · El asistente utiliza el contexto de la cafetería para responder a solicitudes de reserva/,
  )
  assert.match(html, /Memoria y consulta · El bot recuerda el nombre/)
  assert.doesNotMatch(html, /news\.png/)
})
