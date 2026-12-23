# wsmweb

Aplicación web de WorkSpaceManager en React. Sale del repositorio original [famel/WorkSpaceManager](https://github.com/famel/WorkSpaceManager) y va separada del backend, que está en [wsmbackend](https://github.com/beorlegui/wsmbackend).

El workflow `ci.yml` comprueba los tipos, compila la web y guarda el resultado como artefacto.

```bash
npm ci --legacy-peer-deps
npm run build
```
