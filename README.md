# Premium Finance

Landing de préstamos, cotización y asesoramiento.

## Desarrollo

```bash
npm install
npm run dev
```

Abrí [http://localhost:3000](http://localhost:3000).

## Publicar desde GitHub (como un portfolio)

Sí: **GitHub Pages** es gratis y queda una URL fija:

`https://belgregori.github.io/landing-prestamos/`

### Una sola vez, en GitHub

1. Subí el código al repo (commit + push a `master`).
2. Entrá a  
   [github.com/Belgregori/landing-prestamos/settings/pages](https://github.com/Belgregori/landing-prestamos/settings/pages)
3. En **Build and deployment → Source** elegí **GitHub Actions**.
4. Esperá a que termine el workflow **GitHub Pages** (pestaña **Actions**).

Después, cada `git push` vuelve a publicar sola.

Si el primer deploy falla, suele ser porque Pages todavía está en “Deploy from a branch”. Cambialo a **GitHub Actions** y corré de nuevo el workflow.
