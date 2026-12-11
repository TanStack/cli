import { readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { startLocalMock } from '@mockatoo/mockatoo'
import { expect, test } from '@playwright/test'
import type { LocalMock } from '@mockatoo/mockatoo'
import { createReactAppFixture } from './helpers'
import type { E2EApp } from './helpers'

test.describe.serial('Better Auth GitHub sign-in in development', () => {
  let mock: LocalMock
  let fixture: E2EApp

  test.beforeAll(async () => {
    // A local GitHub OAuth mock on a free port: no network, account or
    // secrets. @mockatoo/connect-better-auth reads MOCKATOO_URL when the dev
    // server loads it, so the mock starts before the app.
    mock = await startLocalMock({ port: 0, email: 'test@example.com' })
    fixture = await createReactAppFixture({
      appName: 'better-auth-github-app',
      addOns: ['better-auth'],
      addOnConfig: { 'better-auth': { github: 'mockatoo' } },
      runQualityGatesChecks: true,
      devServerEnv: { MOCKATOO_URL: mock.url },
      afterCreate: async (appDir) => {
        // Parallel tests can move the dev server off port 3000, so let Better
        // Auth use the request's origin instead of BETTER_AUTH_URL.
        const envPath = join(appDir, '.env.local')
        const env = await readFile(envPath, 'utf8')
        await writeFile(envPath, env.replace(/^BETTER_AUTH_URL=.*\n/m, ''))
      },
    })
  })

  test.afterAll(async () => {
    await fixture?.stop()
    await fixture?.cleanup()
    await mock?.close()
  })

  test('@blocking signs in and out with GitHub', async ({ page }) => {
    await page.goto(`${fixture.url}/demo/better-auth`)
    // Retry the click until hydration has attached the handler.
    await expect(async () => {
      await page
        .getByRole('button', { name: 'Continue with GitHub' })
        .click({ timeout: 5_000 })
      await page.waitForURL(`${mock.url}/github/login/oauth/authorize?**`, {
        timeout: 5_000,
      })
    }).toPass({ timeout: 60_000 })

    await page.locator('#email').fill(mock.email)
    await page.locator('#password').fill('local')
    await page.getByRole('button', { name: 'Log in with password' }).click()
    await page.getByRole('button', { name: 'Authorize' }).click()

    await page.waitForURL(`${fixture.url}/demo/better-auth`)
    await expect(
      page.getByText(`You're signed in as ${mock.email}`),
    ).toBeVisible()
    await page.getByRole('button', { name: 'Sign out' }).first().click()
    await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible()
  })
})
