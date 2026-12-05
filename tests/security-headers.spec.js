const { test, expect } = require('@playwright/test');

const expected = {
  'referrer-policy': 'strict-origin-when-cross-origin',
  'x-content-type-options': 'nosniff',
  'x-frame-options': 'DENY',
  'permissions-policy': /geolocation=\(\)/,
  'strict-transport-security': /max-age=\d+/,
  'content-security-policy': /default-src 'self'/,
};

for (const path of ['/', '/report']) {
  test(`security headers on ${path}`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response, `no response for ${path}`).toBeTruthy();

    const headers = await response.allHeaders();
    for (const [name, value] of Object.entries(expected)) {
      expect(headers[name], `${name} missing on ${path}`).toBeDefined();
      if (value instanceof RegExp) {
        expect(headers[name]).toMatch(value);
      } else {
        expect(headers[name]).toBe(value);
      }
    }
  });
}
