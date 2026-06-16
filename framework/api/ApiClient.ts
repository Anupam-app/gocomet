import { APIRequestContext, APIResponse } from '@playwright/test';
import { createLogger, Logger } from '../utils/logger.js';

/**
 * Thin reusable wrapper around Playwright's APIRequestContext.
 * Adds logging, default headers, and a single place to inject auth.
 */
export class ApiClient {
  private readonly log: Logger;

  constructor(
    private readonly request: APIRequestContext,
    private readonly defaultHeaders: Record<string, string> = {},
  ) {
    this.log = createLogger('ApiClient');
  }

  private headers(extra?: Record<string, string>): Record<string, string> {
    return { 'Content-Type': 'application/json', ...this.defaultHeaders, ...extra };
  }

  async get(endpoint: string, headers?: Record<string, string>): Promise<APIResponse> {
    this.log.info(`GET ${endpoint}`);
    return this.request.get(endpoint, { headers: this.headers(headers) });
  }

  async post(
    endpoint: string,
    data?: unknown,
    headers?: Record<string, string>,
  ): Promise<APIResponse> {
    this.log.info(`POST ${endpoint}`);
    return this.request.post(endpoint, { data, headers: this.headers(headers) });
  }

  async put(
    endpoint: string,
    data?: unknown,
    headers?: Record<string, string>,
  ): Promise<APIResponse> {
    this.log.info(`PUT ${endpoint}`);
    return this.request.put(endpoint, { data, headers: this.headers(headers) });
  }

  async patch(
    endpoint: string,
    data?: unknown,
    headers?: Record<string, string>,
  ): Promise<APIResponse> {
    this.log.info(`PATCH ${endpoint}`);
    return this.request.patch(endpoint, { data, headers: this.headers(headers) });
  }

  async delete(endpoint: string, headers?: Record<string, string>): Promise<APIResponse> {
    this.log.info(`DELETE ${endpoint}`);
    return this.request.delete(endpoint, { headers: this.headers(headers) });
  }

  /** Dispatch by verb — used by the data-driven runner. */
  async send(method: string, endpoint: string, payload?: unknown): Promise<APIResponse> {
    switch (method.toUpperCase()) {
      case 'GET':
        return this.get(endpoint);
      case 'POST':
        return this.post(endpoint, payload);
      case 'PUT':
        return this.put(endpoint, payload);
      case 'PATCH':
        return this.patch(endpoint, payload);
      case 'DELETE':
        return this.delete(endpoint);
      default:
        throw new Error(`Unsupported HTTP method: ${method}`);
    }
  }
}
