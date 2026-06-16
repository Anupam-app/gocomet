/**
 * Evaluates a declarative assertion string such as:
 *   "response.data.id == 2"
 *   "response.page == 1"
 *   "response.data.length > 0"
 * against the parsed JSON body.
 *
 * Rather than eval(), it parses "<path> <op> <value>" and resolves the path
 * safely against the object, so authored test data can't execute arbitrary code.
 */
const OPERATORS = ['==', '!=', '>=', '<=', '>', '<'] as const;
type Operator = (typeof OPERATORS)[number];

function resolvePath(root: unknown, path: string): unknown {
  // strip a leading "response." prefix used in the authored cases
  const cleaned = path.replace(/^response\.?/, '');
  if (cleaned === '') return root;
  return cleaned.split('.').reduce<unknown>((acc, key) => {
    if (acc == null) return undefined;
    if (key === 'length' && Array.isArray(acc)) return acc.length;
    return (acc as Record<string, unknown>)[key];
  }, root);
}

function coerce(raw: string): string | number | boolean {
  const trimmed = raw.trim().replace(/^["']|["']$/g, '');
  if (trimmed === 'true') return true;
  if (trimmed === 'false') return false;
  if (/^-?\d+(\.\d+)?$/.test(trimmed)) return Number(trimmed);
  return trimmed;
}

export function evaluateAssertion(body: unknown, expression: string): {
  passed: boolean;
  detail: string;
} {
  const op = OPERATORS.find((o) => expression.includes(o)) as Operator | undefined;
  if (!op) {
    throw new Error(`No supported operator found in assertion: "${expression}"`);
  }
  const [lhsRaw, rhsRaw] = expression.split(op);
  const actual = resolvePath(body, lhsRaw.trim());
  const expected = coerce(rhsRaw);

  let passed: boolean;
  switch (op) {
    case '==':
      passed = actual == expected; // eslint-disable-line eqeqeq
      break;
    case '!=':
      passed = actual != expected; // eslint-disable-line eqeqeq
      break;
    case '>':
      passed = Number(actual) > Number(expected);
      break;
    case '<':
      passed = Number(actual) < Number(expected);
      break;
    case '>=':
      passed = Number(actual) >= Number(expected);
      break;
    case '<=':
      passed = Number(actual) <= Number(expected);
      break;
  }

  return {
    passed,
    detail: `${lhsRaw.trim()} (=${JSON.stringify(actual)}) ${op} ${JSON.stringify(expected)}`,
  };
}
