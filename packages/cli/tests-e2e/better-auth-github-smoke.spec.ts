import { readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { expect, test } from '@playwright/test'
import type { Page } from '@playwright/test'
import { createReactAppFixture } from './helpers'
import type { E2EApp } from './helpers'

const MOCKATOO_ORIGIN = 'https://app.mockatoo.globalunderdog.com'
const email = process.env.MOCKATOO_TEST_EMAIL
const password = process.env.MOCKATOO_TEST_PASSWORD

async function openMockLogin(page: Page, appUrl: string) {
  await page.goto(`${appUrl}/demo/better-auth`)
  // Retry the click until hydration has attached the handler.
  await expect(async () => {
    await page
      .getByRole('button', { name: 'Continue with GitHub' })
      .click({ timeout: 5_000 })
    await page.waitForURL(`${MOCKATOO_ORIGIN}/login**`, { timeout: 5_000 })
  }).toPass({ timeout: 60_000 })
  await expect(page.locator('#email')).toBeVisible()
}

test.describe.serial('Better Auth GitHub sign-in in development', () => {
  let fixture: E2EApp

  test.beforeAll(async () => {
    fixture = await createReactAppFixture({
      appName: 'better-auth-github-app',
      addOns: ['better-auth'],
      addOnConfig: { 'better-auth': { github: 'mockatoo' } },
      runQualityGatesChecks: true,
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
  })

  test('@blocking GitHub sign-in reaches the mock login page', async ({
    page,
  }) => {
    await openMockLogin(page, fixture.url)
  })

  test('@blocking signs in with a Mockatoo test account', async ({ page }) => {
    if (!email || !password) {
      console.log(
        '::notice::Skipped the full GitHub sign-in test: set MOCKATOO_TEST_EMAIL and MOCKATOO_TEST_PASSWORD to run it.',
      )
    }
    test.skip(
      !email || !password,
      'Set MOCKATOO_TEST_EMAIL and MOCKATOO_TEST_PASSWORD to run this test.',
    )

    await openMockLogin(page, fixture.url)
    await page.locator('#email').fill(email!)
    await expect(page.locator('#email')).toHaveValue(email!)
    await page.locator('#password').fill(password!)
    await page.getByRole('button', { name: 'Log in with password' }).click()
    await page.getByRole('button', { name: 'Authorize' }).click()

    await page.waitForURL(`${fixture.url}/demo/better-auth`)
    await expect(page.getByText(`You're signed in as ${email}`)).toBeVisible()
    await page.getByRole('button', { name: 'Sign out' }).first().click()
    await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible()
  })
})
