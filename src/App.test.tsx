import userEvent from '@testing-library/user-event'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'
import { App } from './App'
import { allPages } from './lib/meta'

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )
}

describe('routes', () => {
  it.each(allPages.map((p) => p.path))('%s renders exactly one h1', (path) => {
    renderAt(path)
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getByRole('main')).toBeInTheDocument()
  })

  it('shows the not-found page for unknown paths', () => {
    renderAt('/does-not-exist')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('No signal')
  })

  it('shows the not-found page for unknown case studies', () => {
    renderAt('/work/not-a-project')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('No signal')
  })

  it('labels every case study as a self-initiated concept', () => {
    for (const page of allPages.filter((p) => p.path.startsWith('/work/'))) {
      const { unmount } = renderAt(page.path)
      expect(screen.getByText(/Self-initiated concept/)).toBeInTheDocument()
      unmount()
    }
  })
})

it('rotates the mark and operates the case study excerpts by keyboard', async () => {
  const user = userEvent.setup()
  for (const [route, name, result] of [
    ['/about', 'Turn it around', 'Turn it back'],
    ['/work/good-neighbor-plumbing', 'Water Heaters', /Tank and tankless/],
    ['/work/harlan-steel', 'Railings', /Powder-coated steel/],
    ['/work/pivot', 'Try the light study', /sketch couldn’t load/],
  ] as const) {
    const page = renderAt(route)
    screen.getByRole('button', { name }).focus()
    await user.keyboard('{Enter}')
    expect(await screen.findByText(result)).toBeInTheDocument()
    if (name === 'Railings') expect(screen.queryByText('Westline')).toBeNull()
    page.unmount()
  }
})
