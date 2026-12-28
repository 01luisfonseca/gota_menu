# Menú semanal para la gota

Página con el menú de cada semana y su lista de mercado. Está hecha con [Vite+](https://viteplus.dev/guide/) y Svelte, y se publica en Firebase Hosting. El histórico de semanas vive en Firestore.

## Desarrollo

Necesita Node.js 22.18 o superior y Java 25 o superior, para los emuladores de Firebase.

```bash
npm install
npm --prefix functions install
npm run dev         # página, función y Firestore locales, con las semanas cargadas
npx vp check --fix  # formato, lint y tipos
npm run check       # tipos de los componentes Svelte
npm test
npm run build       # genera dist/
```

## Base de datos

- La colección `semanas` tiene un documento por semana, con el lunes en que empieza como id (`2026-12-28`).
- `firestore.rules` cierra el acceso directo. La página lee por la función `semanas`, en `/api/semanas`, que solo responde a GET y admite 30 consultas por minuto de cada IP. Quien llame directo a la función con una IP inventada queda en 300 por minuto.
- El límite está en una función porque las reglas de Firestore no conocen la IP de quien consulta. Las funciones necesitan el plan Blaze de Firebase.

## Publicar una semana nueva

1. Crea `semanas/AAAA-MM-DD.json`, con la fecha del lunes, a partir de la semana anterior. El formato está en `src/lib/menu.ts`.
2. Revísala con `npm test`.
3. Cárgala en Firestore con `npm run semanas`, que agrega o actualiza las semanas de la carpeta y nunca borra. La página la muestra en máximo cinco minutos, sin volver a desplegar.

`npm run semanas` necesita credenciales de Google (`gcloud auth application-default login` o una cuenta de servicio en `GOOGLE_APPLICATION_CREDENTIALS`) y el proyecto en `GOOGLE_CLOUD_PROJECT`.

La página es pública: solo lleva menús, nunca información personal.

## Despliegue

Cada cambio en `main` carga las semanas y publica la página con GitHub Actions cuando el repositorio tiene configurados, en Settings > Secrets and variables > Actions:

- la variable `FIREBASE_PROJECT_ID`, con el ID del proyecto de Firebase
- el secreto `FIREBASE_SERVICE_ACCOUNT`, con la clave JSON de una cuenta de servicio que tenga los [permisos que pide la acción](https://github.com/FirebaseExtended/action-hosting-deploy/blob/master/docs/service-account.md) y el rol Cloud Datastore User

Las reglas y la función se publican a mano, antes que la página si cambian: `npx firebase-tools deploy --only firestore,functions --project ID_DEL_PROYECTO`.

Para publicar la página a mano: `npm run build && npx firebase-tools deploy --only hosting --project ID_DEL_PROYECTO`.
