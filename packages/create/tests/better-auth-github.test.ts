import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

import ejs from 'ejs'
import { describe, expect, it } from 'vitest'

const root = fileURLToPath(
  new URL('../src/frameworks/react/add-ons/better-auth/', import.meta.url),
)
const render = (file: string, data: Record<string, unknown>) =>
  ejs.render(readFileSync(`${root}${file}`, 'utf8'), {
    addOnEnabled: { 'better-auth': true },
    getPackageManagerExecuteScript: () => 'npx @better-auth/cli secret',
    ...data,
  })

const withGitHub = (github: string) => ({
  addOnOption: { 'better-auth': { github } },
})

describe('Better Auth GitHub sign-in option', () => {
  it('defaults to email and password only', () => {
    const info = JSON.parse(readFileSync(`${root}info.json`, 'utf8'))
    expect(info.options.github.default).toBe('none')

    for (const data of [{ addOnOption: {} }, withGitHub('none')]) {
      const auth = render('assets/src/lib/auth.ts.ejs', data)
      expect(auth).not.toContain('mockatoo')
      expect(auth).not.toContain('socialProviders')
      expect(
        Object.keys(
          JSON.parse(render('package.json.ejs', data)).dependencies,
        ),
      ).toEqual(['better-auth'])
      expect(
        render('assets/src/routes/demo/better-auth.tsx.ejs', data),
      ).not.toContain('GitHub')
      expect(render('assets/_dot_env.local.append.ejs', data)).not.toContain(
        'GITHUB_',
      )
      expect(render('README.md.ejs', data)).not.toContain('GitHub')
    }
  })

  it('uses the mock only in development and real GitHub in production', () => {
    const data = withGitHub('mockatoo')
    const auth = render('assets/src/lib/auth.ts.ejs', data)
    expect(auth).toContain(
      "import { mockGitHub } from '@mockatoo/connect-better-auth'",
    )
    expect(auth).toContain('const useMockGitHub = import.meta.env.DEV')
    expect(auth).toContain('socialProviders: useMockGitHub ? {} : { github }')
    expect(auth).toContain('...(useMockGitHub ? [mockGitHub(github)] : [])')
    expect(auth).toContain('emailAndPassword')

    expect(
      JSON.parse(render('package.json.ejs', data)).dependencies[
        '@mockatoo/connect-better-auth'
      ],
    ).toBe('^0.3.3')
    expect(
      render('assets/src/routes/demo/better-auth.tsx.ejs', data),
    ).toContain("provider: 'github'")
    const env = render('assets/_dot_env.local.append.ejs', data)
    expect(env).toContain('GITHUB_CLIENT_ID=')
    expect(env).toContain('GITHUB_CLIENT_SECRET=')
    expect(render('README.md.ejs', data)).toContain('### GitHub sign-in')
  })

  it('keeps the database adapter alongside GitHub sign-in', () => {
    const auth = render('assets/src/lib/auth.ts.ejs', {
      addOnEnabled: { 'better-auth': true, drizzle: true },
      addOnOption: {
        'better-auth': { github: 'mockatoo' },
        drizzle: { database: 'sqlite' },
      },
    })
    expect(auth).toContain("drizzleAdapter(db, { provider: 'sqlite' })")
    expect(auth).toContain('mockGitHub(github)')
  })
})
