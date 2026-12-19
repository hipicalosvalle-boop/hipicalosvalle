import { Resend } from 'resend';

const RECIPIENT_EMAIL = 'hipicalosvalle@gmail.com';
const SENDER_EMAIL = 'Escuela de Equitación Los Valle <onboarding@resend.dev>';
const EMAIL_SUBJECT = 'Nueva consulta web - Escuela de Equitación Los Valle';

const ALLOWED_SERVICES = new Set([
  'Iniciación y primeros pasos',
  'Doma clásica',
  'Salto',
  'Clases para niños',
  'Clases para adultos',
  'Campamentos y actividades',
  'Paseos por el campo',
  'Información general',
]);

const ALLOWED_LEVELS = new Set([
  'Sin experiencia',
  'Principiante',
  'Intermedio',
  'Avanzado',
]);

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const MIN_FORM_FILL_TIME_MS = 1200;

const ipSubmissions = new Map<string, number[]>();

interface ApiRequest {
  method?: string;
  body?: unknown;
  headers: Record<string, string | string[] | undefined>;
}

interface ApiResponse {
  status: (code: number) => ApiResponse;
  setHeader: (name: string, value: string) => void;
  json: (payload: Record<string, unknown>) => void;
}

interface ContactPayload {
  nombre: string;
  telefono: string;
  email: string;
  servicio: string;
  nivel: string;
  mensaje: string;
  privacidadAceptada: boolean;
  website: string;
  formLoadedAt?: number;
}

function getClientIp(headers: ApiRequest['headers']): string {
  const forwarded = headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim().length > 0) {
    return forwarded.split(',')[0].trim();
  }
  if (Array.isArray(forwarded) && forwarded.length > 0) {
    return forwarded[0].split(',')[0].trim();
  }
  const realIp = headers['x-real-ip'];
  if (typeof realIp === 'string' && realIp.trim().length > 0) {
    return realIp.trim();
  }
  return 'unknown';
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const cutoff = now - RATE_LIMIT_WINDOW_MS;

  // Prune stale IP buckets opportunistically to keep memory bounded
  if (ipSubmissions.size > 500) {
    for (const [key, timestamps] of ipSubmissions.entries()) {
      const recent = timestamps.filter((ts) => ts > cutoff);
      if (recent.length === 0) {
        ipSubmissions.delete(key);
      } else {
        ipSubmissions.set(key, recent);
      }
    }
  }

  const recentAttempts = (ipSubmissions.get(ip) ?? []).filter((ts) => ts > cutoff);
  if (recentAttempts.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipSubmissions.set(ip, recentAttempts);
    return true;
  }

  recentAttempts.push(now);
  ipSubmissions.set(ip, recentAttempts);
  return false;
}

function parseBody(rawBody: unknown): Record<string, unknown> | null {
  if (typeof rawBody === 'string') {
    try {
      const parsed: unknown = JSON.parse(rawBody);
      return parsed && typeof parsed === 'object' && !Array.isArray(parsed)
        ? (parsed as Record<string, unknown>)
        : null;
    } catch {
      return null;
    }
  }
  if (rawBody && typeof rawBody === 'object' && !Array.isArray(rawBody)) {
    return rawBody as Record<string, unknown>;
  }
  return null;
}

function cleanSingleLine(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function validatePayload(body: Record<string, unknown>): {
  data?: ContactPayload;
  error?: string;
} {
  const website = typeof body.website === 'string' ? body.website.trim() : '';
  if (website.length > 0) {
    return { error: 'No se ha podido procesar la solicitud.' };
  }

  const formLoadedAt =
    typeof body.formLoadedAt === 'number' && Number.isFinite(body.formLoadedAt)
      ? body.formLoadedAt
      : undefined;
  if (formLoadedAt !== undefined) {
    const elapsed = Date.now() - formLoadedAt;
    if (elapsed >= 0 && elapsed < MIN_FORM_FILL_TIME_MS) {
      return {
        error: 'Por favor, espera un instante antes de enviar el formulario.',
      };
    }
  }

  const rawNombre = typeof body.nombre === 'string' ? cleanSingleLine(body.nombre) : '';
  const rawTelefono = typeof body.telefono === 'string' ? cleanSingleLine(body.telefono) : '';
  const rawEmail = typeof body.email === 'string' ? cleanSingleLine(body.email) : '';
  const rawServicio = typeof body.servicio === 'string' ? cleanSingleLine(body.servicio) : '';
  const rawNivel = typeof body.nivel === 'string' ? cleanSingleLine(body.nivel) : '';
  const rawMensaje = typeof body.mensaje === 'string' ? body.mensaje.trim() : '';
  const privacidadAceptada = body.privacidadAceptada === true;

  if (rawNombre.length < 3 || rawNombre.length > 120) {
    return { error: 'Introduce un nombre y apellidos válidos.' };
  }

  const digitsOnly = rawTelefono.replace(/\D/g, '');
  const phonePattern = /^[+\d][\d\s().-]{7,18}$/;
  if (
    !rawTelefono ||
    rawTelefono.length > 30 ||
    !phonePattern.test(rawTelefono) ||
    digitsOnly.length < 9 ||
    digitsOnly.length > 15
  ) {
    return { error: 'Introduce un número de teléfono válido (mínimo 9 dígitos).' };
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!rawEmail || rawEmail.length > 160 || !emailPattern.test(rawEmail)) {
    return { error: 'Introduce una dirección de correo electrónico válida.' };
  }

  if (!ALLOWED_SERVICES.has(rawServicio)) {
    return { error: 'Selecciona un servicio de interés válido.' };
  }

  if (!ALLOWED_LEVELS.has(rawNivel)) {
    return { error: 'Selecciona un nivel de experiencia válido.' };
  }

  if (rawMensaje.length < 10 || rawMensaje.length > 3000) {
    return { error: 'El mensaje debe contener entre 10 y 3000 caracteres.' };
  }

  if (!privacidadAceptada) {
    return {
      error: 'Debes aceptar la política de privacidad para enviar la consulta.',
    };
  }

  return {
    data: {
      nombre: rawNombre,
      telefono: rawTelefono,
      email: rawEmail,
      servicio: rawServicio,
      nivel: rawNivel,
      mensaje: rawMensaje,
      privacidadAceptada,
      website,
      formLoadedAt,
    },
  };
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({
      ok: false,
      error: 'Método no permitido. Utiliza POST para enviar consultas.',
    });
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    return res.status(503).json({
      ok: false,
      error:
        'El servicio de correo aún no está configurado en el servidor (falta RESEND_API_KEY). Mientras tanto, puedes contactarnos en hipicalosvalle@gmail.com o en el 645 56 57 00.',
    });
  }

  const clientIp = getClientIp(req.headers);
  if (isRateLimited(clientIp)) {
    return res.status(429).json({
      ok: false,
      error:
        'Se han enviado demasiadas consultas seguidas. Por favor, espera unos minutos antes de volver a intentarlo.',
    });
  }

  const parsedBody = parseBody(req.body);
  if (!parsedBody) {
    return res.status(400).json({
      ok: false,
      error: 'Los datos enviados no tienen un formato JSON válido.',
    });
  }

  const { data: payload, error: validationError } = validatePayload(parsedBody);
  if (validationError || !payload) {
    return res.status(400).json({
      ok: false,
      error: validationError || 'Revisa los datos del formulario e inténtalo de nuevo.',
    });
  }

  const textBody = [
    'NUEVA CONSULTA DESDE LA WEB - ESCUELA DE EQUITACIÓN LOS VALLE',
    '',
    `Nombre: ${payload.nombre}`,
    `Teléfono: ${payload.telefono}`,
    `Correo electrónico: ${payload.email}`,
    `Servicio solicitado: ${payload.servicio}`,
    `Nivel de experiencia: ${payload.nivel}`,
    '',
    'Mensaje:',
    payload.mensaje,
  ].join('\n');

  try {
    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from: SENDER_EMAIL,
      to: [RECIPIENT_EMAIL],
      replyTo: payload.email,
      subject: EMAIL_SUBJECT,
      text: textBody,
    });

    if (error) {
      return res.status(502).json({
        ok: false,
        error:
          'No hemos podido completar el envío del correo en este momento. Por favor, inténtalo de nuevo más tarde o contáctanos en hipicalosvalle@gmail.com o en el 645 56 57 00.',
      });
    }

    return res.status(200).json({
      ok: true,
      id: data?.id ?? null,
    });
  } catch {
    return res.status(500).json({
      ok: false,
      error:
        'Ha ocurrido un error en el servidor al enviar tu consulta. Por favor, inténtalo de nuevo o contáctanos en hipicalosvalle@gmail.com o en el 645 56 57 00.',
    });
  }
}
