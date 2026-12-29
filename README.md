# BRV Services

Sitio de servicio técnico computacional de BRV Services en Linares, Región del Maule.

## Desarrollo local

Usa Node.js 24 y pnpm 10. Desde la carpeta del proyecto:

```powershell
pnpm install --frozen-lockfile
pnpm dev
```

Abre http://localhost:5173. Para habilitar las solicitudes en línea, copia `.env.example` a `.env`, reemplaza `PUBLIC_WEB3FORMS_ACCESS_KEY` por la clave de acceso de tu formulario de Web3Forms y reinicia Vite. Configura hCaptcha en Web3Forms. Con el valor de ejemplo o sin la variable, el formulario prepara un borrador para que el cliente lo revise y envíe por WhatsApp.

## Verificación y producción

```powershell
pnpm check
pnpm build
```

El adaptador genera el despliegue para Vercel. Configura la misma variable de entorno en Vercel antes de compilar. En Windows, el empaquetado local requiere permisos para crear enlaces simbólicos.

## Top 3 de cotizaciones

El ranking cuenta clics acumulados en los botones de servicios y packs que están disponibles. El desarrollo local guarda un registro en `.brv-quote-clicks.log`. Cada entrada contiene solo el nombre de la opción elegida.

En Vercel, configura `BRV_REDIS_REST_URL` y `BRV_REDIS_REST_TOKEN` como variables privadas con la URL REST y el token de una base Upstash Redis. Sin esa configuración, los botones abren WhatsApp y el sitio omite el ranking. El ranking aparece con el primer clic y muestra hasta tres opciones.

## Placas de reseñas con enlace editable

Cada placa lleva un código de cinco caracteres. El QR abre `/r/<código>` y el sticker NFC abre `/r/<código>?n`; ambos redirigen al enlace de reseñas que tenga la placa en ese momento. El destino se cambia en `/placas`, sin reimprimir. Solo se aceptan enlaces de Google o un Place ID.

En desarrollo local, los datos quedan en `.brv-placas.json` y `/placas` se abre sin clave. En Vercel se necesita una base Upstash Redis y `BRV_PLACAS_CLAVE` (12 caracteres o más); sin ellas la página queda cerrada. Al conectar Upstash desde Storage, Vercel agrega `KV_REST_API_URL` y `KV_REST_API_TOKEN`, que ya se reconocen; también sirven `BRV_REDIS_REST_URL` y `BRV_REDIS_REST_TOKEN`, que además activan el ranking de cotizaciones. Cambiar la clave cierra las sesiones abiertas.

En Railway, el servicio `placas-brv` guarda todo en un volumen montado en `/data` y no usa Redis. `RAILWAY_ENVIRONMENT_NAME` (lo pone Railway) hace que se compile un servidor Node, que arranca con el `Procfile`. Variables: `BRV_PLACAS_ARCHIVO=/data/placas.json`, `BRV_SOLO_PLACAS=1` (solo responde `/r`, `/placas` y `/salud`), `BRV_PLACAS_CLAVE`, `ORIGIN` (la dirección pública de Railway) y `ADDRESS_HEADER=X-Real-IP`.

Upstash borra las bases gratuitas sin actividad durante unos 30 días. `vercel.json` consulta `/api/placas-activas` una vez al día para que eso no ocurra.

Los enlaces impresos usan `https://services-brv.vercel.app`. Si el sitio cambia de dominio, define `BRV_PLACAS_ORIGEN` y mantén la dirección anterior funcionando: las placas ya impresas dependen de ella.

Pruebas: `node --test --experimental-strip-types tests/enlace-resenas.test.ts`.
