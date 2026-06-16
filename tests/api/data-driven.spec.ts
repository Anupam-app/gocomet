import { test, expect } from '../../framework/fixtures/fixtures.js';
import { loadTestData, ApiTestCase } from '../../framework/utils/testDataLoader.js';
import { evaluateAssertion } from '../../framework/api/assertions.js';

/**
 * Parameterised API tests: each case in testdata/api-testcases.yaml becomes
 * its own test, so adding coverage is just adding a YAML entry — no new code.
 */
const cases = loadTestData<ApiTestCase[]>('api-testcases.yaml');

test.describe('Data-driven API suite', () => {
  for (const tc of cases) {
    test(`${tc.method} ${tc.endpoint} — ${tc.name}`, async ({ apiClient }) => {
      const res = await apiClient.send(tc.method, tc.endpoint, tc.payload);

      expect(res.status(), `status for "${tc.name}"`).toBe(tc.expected_status);

      if (tc.assertions?.length) {
        const body = await res.json();
        for (const expression of tc.assertions) {
          const { passed, detail } = evaluateAssertion(body, expression);
          expect(passed, `assertion failed → ${detail}`).toBe(true);
        }
      }
    });
  }
});
