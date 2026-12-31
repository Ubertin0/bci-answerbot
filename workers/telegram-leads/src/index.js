const DEFAULT_ALLOWED_ORIGINS = [
  'https://balandin-cloud.ru',
  'https://www.balandin-cloud.ru',
];

const DEFAULT_TURNSTILE_HOSTNAMES = [
  'balandin-cloud.ru',
  'www.balandin-cloud.ru',
];

const EXPECTED_TURNSTILE_ACTION = 'contact';
const TURNSTILE_VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
const MAX_BODY_BYTES = 16 * 1024;

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function cleanText(value, maxLen = 500) {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function getAllowedOrigin(request, env) {
  const origin = request.headers.get('Origin') || '';
  const extraOrigins = env.ALLOWED_ORIGINS
    ? env.ALLOWED_ORIGINS.split(',').map((s) => s.trim()).filter(Boolean)
    : [];
  const allowed = new Set([...DEFAULT_ALLOWED_ORIGINS, ...extraOrigins]);
  return allowed.has(origin) ? origin : null;
}

function corsHeaders(allowedOrigin) {
  const headers = {
    'Content-Type': 'application/json; charset=utf-8',
    'Vary': 'Origin',
    'X-Content-Type-Options': 'nosniff',
    'Cache-Control': 'no-store',
    'Referrer-Policy': 'no-referrer',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
  };
  if (allowedOrigin) {
    headers['Access-Control-Allow-Origin'] = allowedOrigin;
  }
  return headers;
}

function jsonResponse(payload, status, allowedOrigin) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: corsHeaders(allowedOrigin),
  });
}

async function verifyTurnstile(token, clientIp, env) {
  if (!env.TURNSTILE_SECRET_KEY) {
    console.error(JSON.stringify({ event: 'missing_turnstile_secret' }));
    return { ok: false, status: 500, error: 'Server is not configured' };
  }

  if (typeof token !== 'string' || token.length === 0 || token.length > 2048) {
    return { ok: false, status: 403, error: 'Bot verification failed' };
  }

  const extraHostnames = env.TURNSTILE_HOSTNAMES
    ? env.TURNSTILE_HOSTNAMES.split(',').map((h) => h.trim()).filter(Boolean)
    : [];
  const expectedHostnames = new Set([...DEFAULT_TURNSTILE_HOSTNAMES, ...extraHostnames]);

  if (expectedHostnames.size === 0) {
    return { ok: false, status: 500, error: 'Server is not configured' };
  }

  const formParams = new URLSearchParams({
    secret: env.TURNSTILE_SECRET_KEY,
    response: token,
  });
  if (clientIp) {
    formParams.set('remoteip', clientIp);
  }

  let result;
  try {
    const res = await fetch(TURNSTILE_VERIFY_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      signal: AbortSignal.timeout(10000),
      body: formParams,
    });
    if (!res.ok) {
      console.error(JSON.stringify({ event: 'turnstile_http_error', status: res.status }));
      return { ok: false, status: 403, error: 'Bot verification failed' };
    }
    result = await res.json();
  } catch (err) {
    console.error(
      JSON.stringify({
        event: 'turnstile_fetch_exception',
        message: err instanceof Error ? err.message : 'unknown',
      })
    );
    return { ok: false, status: 403, error: 'Bot verification failed' };
  }

  if (
    !result ||
    result.success !== true ||
    result.action !== EXPECTED_TURNSTILE_ACTION ||
    !expectedHostnames.has(result.hostname)
  ) {
    console.warn(
      JSON.stringify({
        event: 'turnstile_rejected',
        codes: Array.isArray(result?.['error-codes']) ? result['error-codes'] : [],
      })
    );
    return { ok: false, status: 403, error: 'Bot verification failed' };
  }

  return { ok: true };
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const allowedOrigin = getAllowedOrigin(request, env);

    if (request.method === 'OPTIONS') {
      if (url.pathname !== '/submit') {
        return jsonResponse({ ok: false, error: 'Not found' }, 404, allowedOrigin);
      }
      if (!allowedOrigin) {
        return new Response(null, { status: 403 });
      }
      return new Response(null, {
        status: 204,
        headers: corsHeaders(allowedOrigin),
      });
    }

    if (request.method === 'GET' && url.pathname === '/') {
      return jsonResponse({ ok: true }, 200, allowedOrigin);
    }

    if (request.method !== 'POST') {
      return jsonResponse({ ok: false, error: 'Method not allowed' }, 405, allowedOrigin);
    }

    if (url.pathname !== '/submit') {
      return jsonResponse({ ok: false, error: 'Not found' }, 404, allowedOrigin);
    }

    if (!allowedOrigin) {
      return jsonResponse({ ok: false, error: 'Origin not allowed' }, 403, null);
    }

    const contentType = (request.headers.get('Content-Type') || '').toLowerCase();
    if (!contentType.startsWith('application/json')) {
      return jsonResponse({ ok: false, error: 'Unsupported Media Type' }, 415, allowedOrigin);
    }

    const contentLength = Number(request.headers.get('Content-Length') || '0');
    if (contentLength > MAX_BODY_BYTES) {
      return jsonResponse({ ok: false, error: 'Payload too large' }, 413, allowedOrigin);
    }

    if (!env.TELEGRAM_BOT_TOKEN || !env.TELEGRAM_CHAT_ID) {
      console.error(JSON.stringify({ event: 'missing_secrets' }));
      return jsonResponse({ ok: false, error: 'Server is not configured' }, 500, allowedOrigin);
    }

    let rawBody;
    try {
      rawBody = await request.text();
    } catch {
      return jsonResponse({ ok: false, error: 'Failed to read body' }, 400, allowedOrigin);
    }

    if (rawBody.length > MAX_BODY_BYTES) {
      return jsonResponse({ ok: false, error: 'Payload too large' }, 413, allowedOrigin);
    }

    let data;
    try {
      data = JSON.parse(rawBody);
    } catch {
      return jsonResponse({ ok: false, error: 'Invalid JSON' }, 400, allowedOrigin);
    }

    if (!data || typeof data !== 'object') {
      return jsonResponse({ ok: false, error: 'Invalid payload' }, 400, allowedOrigin);
    }

    // Silent honeypot check
    if (cleanText(data.honeypot, 100)) {
      return jsonResponse({ ok: true }, 200, allowedOrigin);
    }

    const name = cleanText(data.name, 120);
    const contact = cleanText(data.contact, 160);
    const company = cleanText(data.company, 160);
    const plan = cleanText(data.plan, 120);
    const contour = cleanText(data.contour, 120);
    const comment = cleanText(data.comment, 1000);
    const timestamp = cleanText(data.timestamp, 64) || new Date().toISOString();

    if (!name || !contact) {
      return jsonResponse(
        { ok: false, error: 'Fields "name" and "contact" are required' },
        400,
        allowedOrigin
      );
    }

    const clientIp = request.headers.get('CF-Connecting-IP') || '';
    const turnstileCheck = await verifyTurnstile(
      data['cf-turnstile-response'],
      clientIp,
      env
    );
    if (!turnstileCheck.ok) {
      return jsonResponse(
        { ok: false, error: turnstileCheck.error },
        turnstileCheck.status,
        allowedOrigin
      );
    }

    const lines = [
      '<b>Новая заявка с balandin-cloud.ru</b>',
      '',
      `<b>Имя:</b> ${escapeHtml(name)}`,
      `<b>Контакт:</b> ${escapeHtml(contact)}`,
      company ? `<b>Компания:</b> ${escapeHtml(company)}` : null,
      plan ? `<b>Формат:</b> ${escapeHtml(plan)}` : null,
      contour ? `<b>Контур:</b> ${escapeHtml(contour)}` : null,
      comment ? `\n<b>Задача:</b>\n${escapeHtml(comment)}` : null,
      '',
      `<i>Время: ${escapeHtml(timestamp)}</i>`,
    ].filter((line) => line !== null);

    const telegramApiUrl = `https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`;

    try {
      const tgResponse = await fetch(telegramApiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: env.TELEGRAM_CHAT_ID,
          text: lines.join('\n'),
          parse_mode: 'HTML',
          disable_web_page_preview: true,
        }),
      });

      if (!tgResponse.ok) {
        const errStatus = tgResponse.status;
        console.error(JSON.stringify({ event: 'telegram_api_error', status: errStatus }));
        return jsonResponse({ ok: false, error: 'Delivery failed' }, 502, allowedOrigin);
      }

      console.log(JSON.stringify({ event: 'lead_delivered', plan, contour }));
      return jsonResponse({ ok: true }, 200, allowedOrigin);
    } catch (err) {
      console.error(
        JSON.stringify({
          event: 'telegram_fetch_exception',
          message: err instanceof Error ? err.message : 'unknown',
        })
      );
      return jsonResponse({ ok: false, error: 'Delivery failed' }, 502, allowedOrigin);
    }
  },
};
