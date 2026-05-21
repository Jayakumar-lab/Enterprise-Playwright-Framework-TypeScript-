# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: component\sampleComponent.spec.ts >> @component sample >> smoke: component can mount in isolation page (placeholder harness)
- Location: src\component\sampleComponent.spec.ts:4:7

# Error details

```
Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost:3000/
Call log:
  - navigating to "http://localhost:3000/", waiting until "domcontentloaded"

```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test.describe('@component sample', () => {
  4  |   test('smoke: component can mount in isolation page (placeholder harness)', async ({ page }) => {
  5  |     // For real React/Angular/Vue component testing, you'd use Playwright Component Testing
  6  |     // (requires additional setup). This scaffold provides a runnable example hook.
> 7  |     await page.goto(process.env.COMPONENT_BASE_URL || 'http://localhost:3000', { waitUntil: 'domcontentloaded' });
     |                ^ Error: page.goto: net::ERR_CONNECTION_REFUSED at http://localhost:3000/
  8  | 
  9  |     // Generic assertion: DOM rendered.
  10 |     await expect(page.locator('body')).toBeVisible();
  11 |   });
  12 | });
  13 | 
  14 | 
```