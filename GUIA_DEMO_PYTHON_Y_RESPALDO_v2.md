# Guía Paso a Paso — Demostración en Vivo con Python y Plan de Respaldo (v2)

Esta guía prepara **TaskFlow UCAB (Python 3.12)** en GitHub para ejecutar la demo en vivo en **~4 minutos** durante la exposición (17–19 min totales), cumpliendo todos los sub-criterios de los **6/6 puntos** de *Ejecución del ejemplo práctico*.

---

## Parte 1: Subir el proyecto a GitHub (1–2 días antes de clase)

### Paso 1. Crear repositorio público en GitHub
1. Entra a [github.com/new](https://github.com/new).
2. Nombre sugerido: `taskflow-ucab-python-cicd`
3. Visibilidad: **Public** *(minutos gratuitos ilimitados de GitHub Actions y GitHub Pages)*.
4. Deja sin marcar *Add a README* y `.gitignore` (ya están listos en `demo-app-python/`).
5. Haz clic en **Create repository**.

### Paso 2. Verificar localmente y subir la versión inicial (`v1.0.0`)
Abre PowerShell dentro de `demo-app-python`:

```powershell
cd C:\Users\carlos\.gemini\antigravity\scratch\exposicion-cicd-github-actions-v2\demo-app-python

# 1. Validar sintaxis Python (Fail Fast)
python -m compileall -q app tests

# 2. Correr las 5 pruebas unitarias
python -m unittest discover -s tests -v

# 3. Compilar el artefacto dist/
python -m app.build

# 4. Inicializar Git y subir (reemplaza TU_USUARIO)
git init -b main
git add .
git commit -m "feat: version inicial v1.0.0 en Python con CI/CD"
git remote add origin https://github.com/TU_USUARIO/taskflow-ucab-python-cicd.git
git push -u origin main
```

### Paso 3. Activar GitHub Pages con GitHub Actions
1. Ve a **Settings → Pages** en tu repositorio.
2. En **Build and deployment → Source**, selecciona **`GitHub Actions`**.
3. Abre la pestaña **Actions** y, si la primera corrida falló antes de activar Pages, pulsa **Re-run all jobs** (o **Run workflow**).
4. En ~25 segundos tendrás los 3 jobs en verde y tu URL pública activa:
   `https://TU_USUARIO.github.io/taskflow-ucab-python-cicd/`

---

## Parte 2: Demostración en Vivo (4:00 min en la Diapositiva 9)

### Deja abierto antes de empezar
- **VS Code:** abierto en `demo-app-python/` con `app/config.py` visible y terminal integrada lista.
- **Navegador (Pestaña 1):** `https://github.com/TU_USUARIO/taskflow-ucab-python-cicd/actions`
- **Navegador (Pestaña 2):** `https://TU_USUARIO.github.io/taskflow-ucab-python-cicd/` (mostrando `v1.0.0`)

### Cambio rápido en vivo (Paso 1 — Carlos)
En `app/config.py`, edita solo estas dos líneas:

```python
APP_VERSION = "1.1.0"
RELEASE_BANNER = "Versión 1.1.0 compilada con Python y desplegada en vivo en clase"
```

Guarda (`Ctrl + S`) y ejecuta:

```bash
git add app/config.py
git commit -m "feat: actualizar TaskFlow Python a v1.1.0 en vivo"
git push origin main
```

### Evidencia que deben señalar en pantalla (6/6 pts en rúbrica)
1. **Preparación y contexto (1 pt):** Diapositiva 8 + vista de la app actual en `v1.0.0`.
2. **Puesta en funcionamiento (2 pts):** Edición en `app/config.py`, `git push` y apertura del workflow en la pestaña **Actions**.
3. **Funcionamiento principal (2 pts):** Cadena visual `ci-test` → `build-artifact` → `deploy-pages` corriendo en `ubuntu-latest` con Python 3.12.
4. **Verificación del resultado (1 pt):**
   - Log de `ci-test` mostrando **`Ran 5 tests in 0.001s — OK`**.
   - Artefacto **`github-pages`** listado en el resumen del workflow.
   - Recarga (`Ctrl + F5`) en GitHub Pages mostrando **`v1.1.0`**, nuevo banner y pie **`Python 3.12 · Build # · Commit SHA`** idéntico al run de Actions.

---

## Parte 3: Plan de Respaldo Obligatorio (por si falla el internet del aula)

Guarda una carpeta `respaldo/` junto a `Presentacion_CICD_GitHub_Actions_v2.pptx` con:
1. `01_codigo_python_y_yaml.png` — VS Code mostrando `app/config.py` y `.github/workflows/ci-cd.yml`.
2. `02_actions_grafo_verde.png` — Los 3 jobs en verde en la pestaña Actions.
3. `03_logs_unittest_ok.png` — Log de `ci-test` mostrando las 5 pruebas `ok` y `OK`.
4. `04_artefacto_y_url.png` — Resumen del workflow con el artefacto `github-pages` y el enlace de despliegue.
5. `05_web_v110_produccion.png` — Navegador en GitHub Pages mostrando `v1.1.0`, `Python 3.12`, `Build #` y `Commit SHA`.
6. `demo_respaldo.mp4` — Video breve (~45–60 s) grabado en Windows con **`Win + Alt + R`** durante tu ensayo.

> **Recordatorio antes de la exposición:** Después de ensayar y tomar capturas, regresa `APP_VERSION` a `"1.0.0"` en `app/config.py` y haz `git push` para que en clase el sitio arranque en `v1.0.0` listo para actualizarse en vivo a `v1.1.0`.
