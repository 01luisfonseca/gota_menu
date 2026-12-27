# Menú semanal para la gota

Página con el menú de cada semana y su lista de mercado. Está hecha con [Vite+](https://viteplus.dev/guide/) y Svelte, y se publica en Firebase Hosting.

## Desarrollo

Necesita Node.js 22.18 o superior.

```bash
npm install
npm run dev         # servidor local
npx vp check --fix  # formato, lint y tipos
npm run check       # tipos de los componentes Svelte
npm test
npm run build       # genera dist/
```

## Publicar una semana nueva

Agrega la semana al final de `SEMANAS` en `src/lib/menu.ts`. La página es pública: solo lleva menús, nunca información personal.

## Despliegue

Cada cambio en `main` se publica con GitHub Actions cuando el repositorio tiene configurados, en Settings > Secrets and variables > Actions:

- la variable `FIREBASE_PROJECT_ID`, con el ID del proyecto de Firebase
- el secreto `FIREBASE_SERVICE_ACCOUNT`, con la clave JSON de una cuenta de servicio que tenga los [permisos que pide la acción](https://github.com/FirebaseExtended/action-hosting-deploy/blob/master/docs/service-account.md)

Para publicar a mano: `npm run build && npx firebase-tools deploy --only hosting --project ID_DEL_PROYECTO`.
