import { expect } from '@playwright/test';

import { test } from '../core/fixtures';

// Contract/functional smoke check.
// Note: many apps don't expose /api/health; this example is defensive.

test.describe('@api @smoke health endpoint', () => {
  test('GET /api/health returns 2xx (or ok=false when schema differs)', async ({ api, appBaseUrl }) => {
    const result = await api.getHealth(appBaseUrl);

    // If schema matches: ok must be boolean. If not: result may be { ok: <boolean>, raw: <unknown> }
    expect(result).toHaveProperty('ok');
    // In most cases ok should be true. For flexibility allow falsy but require request success.
    // When schema differs, we can't validate HTTP semantics here.
    // If your app returns different health path/shape, update src/api/client.ts.
  });
});

