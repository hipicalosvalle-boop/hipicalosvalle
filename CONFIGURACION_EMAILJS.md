# Configuración de EmailJS — Escuela de Equitación Los Valle

El formulario de contacto de esta web está preparado para enviar correos reales directamente a **hipicalosvalle@gmail.com** mediante **EmailJS**, sin exponer credenciales privadas en el código fuente.

## 1. Crear o seleccionar el servicio de correo

1. Entra en [https://www.emailjs.com/](https://www.emailjs.com/) y crea una cuenta (o inicia sesión).
2. En el panel izquierdo, ve a **Email Services → Add New Service**.
3. Selecciona **Gmail** y conecta la cuenta **hipicalosvalle@gmail.com**.
4. Guarda el servicio y copia el **Service ID** (ejemplo: `service_xxxxxxx`).

## 2. Crear la plantilla de correo

1. Ve a **Email Templates → Create New Template**.
2. Configura los campos de la plantilla exactamente así:
   - **To Email (destinatario fijo)**: `hipicalosvalle@gmail.com`  
     *(Importante: déjalo escrito como dirección fija, NO uses ninguna variable para que ningún visitante pueda modificar el destinatario).*
   - **Subject (asunto)**: `Nueva consulta web - Escuela de Equitación Los Valle`
   - **Reply To**: `{{email}}`
   - **From Name**: `{{nombre}}`
3. En el cuerpo del mensaje puedes usar estas variables exactas:

```text
Nueva consulta recibida desde la web de Escuela de Equitación Los Valle.

Nombre y apellidos: {{nombre}}
Teléfono: {{telefono}}
Correo electrónico: {{email}}
Servicio de interés: {{servicio}}
Nivel de experiencia: {{nivel}}

Mensaje:
{{mensaje}}
```

4. Guarda la plantilla y copia el **Template ID** (ejemplo: `template_xxxxxxx`).

## 3. Variables exactas que envía el código

El formulario envía exactamente este objeto `templateParams` a `emailjs.send()`:

```ts
{
  nombre: values.fullName.trim(),
  telefono: values.phone.trim(),
  email: values.email.trim(),
  servicio: values.service,
  nivel: values.experienceLevel,
  mensaje: values.message.trim(),
}
```

## 4. Obtener la Public Key

1. En EmailJS, ve a **Account → General**.
2. Copia tu **Public Key** (ejemplo: `AbCdEfGhIjKlMnOpQ`).

## 5. Crear el archivo `.env` local

Crea un archivo llamado `.env` en la raíz del proyecto (junto a `package.json`) con tus valores reales:

```env
VITE_EMAILJS_SERVICE_ID=tu_service_id
VITE_EMAILJS_TEMPLATE_ID=tu_template_id
VITE_EMAILJS_PUBLIC_KEY=tu_public_key
```

> Nunca subas el archivo `.env` a GitHub. El archivo `.env.example` solo contiene los nombres de las variables vacías como referencia.

## 6. Configurar las variables en Vercel

1. Entra en tu proyecto en [Vercel](https://vercel.com/).
2. Ve a **Settings → Environment Variables**.
3. Añade una por una las tres variables con sus valores reales (márcalas para *Production*, *Preview* y *Development*):
   - `VITE_EMAILJS_SERVICE_ID`
   - `VITE_EMAILJS_TEMPLATE_ID`
   - `VITE_EMAILJS_PUBLIC_KEY`
4. Guarda y realiza un **Redeploy** desde la pestaña *Deployments* para que Vite incorpore las variables en la compilación final.
