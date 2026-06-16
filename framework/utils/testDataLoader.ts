import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import yaml from 'js-yaml';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '../../');

/**
 * Loads test data from the /testdata directory.
 * Supports both .json and .yaml/.yml so test cases can be authored as data.
 */
export function loadTestData<T>(relativePath: string): T {
  const fullPath = resolve(ROOT, 'testdata', relativePath);
  const raw = readFileSync(fullPath, 'utf-8');
  if (relativePath.endsWith('.json')) {
    return JSON.parse(raw) as T;
  }
  if (relativePath.endsWith('.yaml') || relativePath.endsWith('.yml')) {
    return yaml.load(raw) as T;
  }
  throw new Error(`Unsupported test data format: ${relativePath}`);
}

/** Shape of a declarative API test case (mirrors the spec example). */
export interface ApiTestCase {
  name: string;
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  endpoint: string;
  payload?: Record<string, unknown>;
  expected_status: number;
  assertions?: string[];
}
