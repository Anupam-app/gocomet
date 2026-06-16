/**
 * Tiny structured logger. Avoids pulling in a heavy dependency while still
 * giving timestamped, level-tagged output that shows up cleanly in CI logs.
 */
type Level = 'INFO' | 'WARN' | 'ERROR' | 'DEBUG';

const COLORS: Record<Level, string> = {
  INFO: '\x1b[36m',
  WARN: '\x1b[33m',
  ERROR: '\x1b[31m',
  DEBUG: '\x1b[90m',
};
const RESET = '\x1b[0m';

function emit(level: Level, scope: string, message: string): void {
  const ts = new Date().toISOString();
  const color = process.env.CI ? '' : COLORS[level];
  const reset = process.env.CI ? '' : RESET;
  // eslint-disable-next-line no-console
  console.log(`${color}[${ts}] [${level}] [${scope}] ${message}${reset}`);
}

export class Logger {
  constructor(private readonly scope: string) {}

  info(msg: string): void {
    emit('INFO', this.scope, msg);
  }
  warn(msg: string): void {
    emit('WARN', this.scope, msg);
  }
  error(msg: string): void {
    emit('ERROR', this.scope, msg);
  }
  debug(msg: string): void {
    if (process.env.DEBUG) emit('DEBUG', this.scope, msg);
  }
}

export const createLogger = (scope: string): Logger => new Logger(scope);
