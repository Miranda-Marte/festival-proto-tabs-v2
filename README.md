# Festival template (Next.js)

## Desarrollo

```bash
npm install
npm run dev
```

Abre **http://localhost:3000** (o la URL que imprima la terminal). Solo debe haber **un** `npm run dev` a la vez.

### Error `EADDRINUSE` / “address already in use … :3000”

Ese puerto lo está usando otro proceso (casi siempre un `npm run dev` que quedó en segundo plano). En macOS:

```bash
npm run dev:fix
```

Eso libera el puerto 3000 y arranca el servidor. O manualmente:

```bash
npm run kill:3000
npm run dev
```

### Por qué a veces “desaparece” la página (500 / “localhost no responde”)

No es un bug de tu código en cada guardado: suele ser una de estas dos cosas:

1. **Caché `.next` corrupta** (interrupción del servidor, muchos guardados rápidos, o límites de *file watchers* en macOS). Next intenta cargar un chunk que ya no existe → error 500 tipo `Cannot find module './xxx.js'`.
2. **Un proceso viejo de Node sigue ocupando el puerto 3000** y sirve un estado roto mientras tú crees que estás en el servidor nuevo.

### Arreglo rápido (si no ves la app)

1. En la terminal donde corre el dev server: **Ctrl+C** (parar del todo).
2. Si hace falta, libera el puerto 3000:
   ```bash
   lsof -i :3000
   kill <PID>
   ```
3. Arranca limpio:
   ```bash
   npm run dev:fresh
   ```

`dev:fresh` borra `.next` y vuelve a levantar el servidor (tarda un poco más la primera vez, pero deja la caché coherente).

### Modo dev más rápido (opcional)

Por defecto `npm run dev` usa el bundler clásico de Next (sin `--turbo`), suele ser más estable en macOS. Si quieres **Turbopack** (más rápido, a veces más sensible a cachés):

```bash
npm run dev:turbo
```

### Si ves errores `EMFILE: too many open files` (macOS)

Sube el límite en la sesión actual:

```bash
ulimit -n 10240
```

Luego vuelve a ejecutar `npm run dev`.

## Producción

```bash
npm run build
npm run start
```
