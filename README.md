# wsmweb

Aplicación web de WorkSpaceManager en React. Sale del repositorio original [famel/WorkSpaceManager](https://github.com/famel/WorkSpaceManager) y va separada del backend, que está en [wsmbackend](https://github.com/beorlegui/wsmbackend).

El workflow `ci.yml` comprueba los tipos, pasa las pruebas, compila la web y guarda el resultado como artefacto. `sast.yml` pasa CodeQL y `secretos.yml` revisa el historial con Gitleaks.

```bash
npm ci --legacy-peer-deps
npm test -- --watchAll=false
npm run build
```
