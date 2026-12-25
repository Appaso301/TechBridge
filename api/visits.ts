/// <reference types="node" />

interface InfoWorldCounterRequest {
  method?: string;
  headers: {
    origin?: string;
    host?: string;
  };
}

interface InfoWorldCounterResponse {
  setHeader(name: string, value: string): void;
  status(code: number): InfoWorldCounterResponse;
  json(body: unknown): void;
}

interface InfoWorldRedisModule {
  Redis: {
    fromEnv(): {
      incr(key: string): Promise<number>;
    };
  };
}

const { Redis } = require('@upstash/redis') as InfoWorldRedisModule;

const counterKey = 'infosworld:page-visits';

function redactRedisCredentials(message: string): string {
  let redactedMessage = message;
  for (const credential of [
    process.env['UPSTASH_REDIS_REST_URL'],
    process.env['UPSTASH_REDIS_REST_TOKEN']
  ]) {
    if (credential) {
      redactedMessage = redactedMessage.split(credential).join('[redacted]');
    }
  }
  return redactedMessage;
}

async function handler(req: InfoWorldCounterRequest, res: InfoWorldCounterResponse): Promise<void> {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.status(405).json({ error: 'Method not allowed.' });
    return;
  }

  const origin = req.headers.origin;
  const host = req.headers.host;
  if (typeof origin !== 'string' || typeof host !== 'string') {
    res.status(403).json({ error: 'Same-origin requests are required.' });
    return;
  }

  try {
    if (new URL(origin).host.toLowerCase() !== host.toLowerCase()) {
      res.status(403).json({ error: 'Same-origin requests are required.' });
      return;
    }
  } catch {
    res.status(403).json({ error: 'Same-origin requests are required.' });
    return;
  }

  const redisUrlConfigured = Boolean(process.env['UPSTASH_REDIS_REST_URL']);
  const redisTokenConfigured = Boolean(process.env['UPSTASH_REDIS_REST_TOKEN']);
  if (!redisUrlConfigured || !redisTokenConfigured) {
    console.error('Info\'sWorld counter is missing Upstash configuration.', {
      redisUrlConfigured,
      redisTokenConfigured
    });
    res.status(503).json({ error: 'The Info\'sWorld page-visit counter is unavailable.' });
    return;
  }

  try {
    const count = await Redis.fromEnv().incr(counterKey);
    res.status(200).json({ count });
  } catch (error) {
    const diagnostic = error instanceof Error
      ? { name: error.name, message: redactRedisCredentials(error.message) }
      : { name: 'UnknownError', message: 'A non-Error value was thrown.' };
    console.error('Info\'sWorld counter Redis request failed.', diagnostic);
    res.status(503).json({ error: 'The Info\'sWorld page-visit counter is unavailable.' });
  }
}

module.exports = handler;
