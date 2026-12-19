# Configuración de Resend — Escuela de Equitación Los Valle

El formulario de contacto envía ahora los datos mediante una petición `POST` a la función de servidor `/api/contact` (`api/contact.ts`), preparada para **Vercel** y basada en el SDK oficial de **Resend**.

## 1. Obtener tu API Key en Resend

1. Entra en [https://resend.com/](https://resend.com/) y crea una cuenta o inicia sesión.
2. Ve a **API Keys → Create API Key**.
3. Asigna un nombre (por ejemplo: `los-valle-web`), permiso de envío (*Sending access*) y copia la clave (`re_...`).

> **Importante:** Nunca subas tu clave real a GitHub ni la escribas en archivos del proyecto ni uses el prefijo `VITE_`.

## 2. Configurar la variable de entorno en Vercel

1. Entra en tu proyecto en [Vercel](https://vercel.com/).
2. Ve a **Settings → Environment Variables**.
3. Crea la variable:
   - **Key**: `RESEND_API_KEY`
   - **Value**: tu clave real de Resend (`re_...`)
   - **Environments**: Production, Preview y Development.
4. Guarda los cambios y realiza un **Redeploy** en Vercel para que la función `/api/contact` reciba la clave.

## 3. Sobre el remitente de pruebas y el destinatario

- **Destinatario configurado:** `hipicalosvalle@gmail.com`
- **Remitente inicial autorizado por Resend:** `Escuela de Equitación Los Valle <onboarding@resend.dev>`
- **Reply-To:** la dirección de correo real escrita por el visitante, para que podáis responder directamente.

> Nota de Resend: mientras no verifiques un dominio propio en Resend, el remitente de pruebas `onboarding@resend.dev` únicamente permite enviar correos a la dirección de correo asociada a tu propia cuenta de Resend. Asegúrate de crear la cuenta de Resend con `hipicalosvalle@gmail.com` (o verificar un dominio propio cuando quieras enviar desde él).

## 4. Qué archivos subir a GitHub para desplegar en Vercel

Sube los cambios realizados en estos archivos:
- `api/contact.ts` (nuevo)
- `src/components/ContactSection.tsx`
- `src/data/schoolData.ts`
- `src/vite-env.d.ts`
- `package.json`
- `.env.example`
- `CONFIGURACION_RESEND.md` (nuevo)
- Y confirma el borrado de `CONFIGURACION_EMAILJS.md`.

*(No subas ningún archivo `.env` con claves reales).*
