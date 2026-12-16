import { expect, test } from '@playwright/test'

import {
  attachRuntimeGuards,
  createReactAppFixture,
  getRepoPath,
  optimizePageForFastE2E,
} from './helpers'

test('@matrix creates and renders the resume template', async ({ page }) => {
  const fixture = await createReactAppFixture({
    appName: 'resume-template-smoke-app',
    template: getRepoPath('examples/react/resume/template.json'),
  })
  const guards = attachRuntimeGuards(page, fixture.url)

  try {
    await optimizePageForFastE2E(page)
    await page.goto(fixture.url)
    await expect(page.getByRole('heading', { name: /Hi, I'm Jane Smith\./ })).toBeVisible()
    await expect(page.getByText('Product-minded frontend engineer')).toBeVisible()

    await page.getByRole('link', { name: 'Resume' }).click()
    await expect(page).toHaveURL(/\/$/)
  } finally {
    try {
      guards.assertClean()
    } finally {
      guards.dispose()
      await fixture.stop()
      await fixture.cleanup()
    }
  }
})

test('@matrix creates and renders the ecommerce template', async ({ page, request }) => {
  const fixture = await createReactAppFixture({
    appName: 'ecommerce-template-smoke-app',
    template: getRepoPath('examples/react/ecommerce/template.json'),
    runQualityGatesChecks: true,
  })
  const guards = attachRuntimeGuards(page, fixture.url)

  try {
    await optimizePageForFastE2E(page)
    await page.goto(fixture.url)
    await expect(page.getByRole('heading', { name: 'The TanStack Storefront.' })).toBeVisible()

    await page.getByRole('link', { name: 'Browse Catalog' }).click()
    await expect(page).toHaveURL(/\/#products$/)

    await page.route('**/api/product-chat', async (route) => {
      const { threadId } = route.request().postDataJSON()
      expect(threadId).toBe('storefront-assistant')
      const messageId = 'storefront-reply'
      const runId = 'storefront-run'
      const events = [
        { type: 'RUN_STARTED', threadId, runId },
        { type: 'TEXT_MESSAGE_START', messageId, role: 'assistant' },
        { type: 'TEXT_MESSAGE_CONTENT', messageId, delta: 'Local storefront reply' },
        { type: 'TEXT_MESSAGE_END', messageId },
        { type: 'RUN_FINISHED', threadId, runId },
      ]
      await route.fulfill({
        contentType: 'text/event-stream',
        body: events.map((event) => `data: ${JSON.stringify(event)}\n\n`).join(''),
      })
    })
    const assistant = page.getByRole('button', { name: 'AI Product Expert' })
    const input = page.getByPlaceholder('Ask about products, bundles, or where to start...')
    await expect(async () => {
      if (!(await input.isVisible())) {
        await assistant.click({ timeout: 1000 })
      }
      await expect(input).toBeVisible({ timeout: 1000 })
    }).toPass({ timeout: 15000 })
    await input.fill('What do you recommend?')
    await input.press('Enter')
    await expect(page.getByText('Local storefront reply', { exact: true })).toBeVisible()

    const response = await request.post(`${fixture.url}/api/product-chat`, {
      data: { messages: [] },
    })
    expect(response.status()).toBe(400)
    expect(await response.json()).toEqual({ error: 'A threadId is required' })
  } finally {
    try {
      guards.assertClean()
    } finally {
      guards.dispose()
      await fixture.stop()
      await fixture.cleanup()
    }
  }
})
