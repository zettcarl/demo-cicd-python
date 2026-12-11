# TaskFlow UCAB (Python) — Ejemplo Práctico de CI/CD con GitHub Actions

**Cátedra:** Fundamentos de Desarrollo de Software — UCAB  
**Profesor:** Joselito De Sousa  
**Grupo 3:** Carlos Zahalka y Dylan Hernández

## ¿Qué demuestra este proyecto?
Un flujo completo de **Integración Continua (CI)** y **Despliegue Continuo (CD)** escrito 100 % en **Python 3.12** (librería estándar, sin dependencias externas) con **GitHub Actions** y **GitHub Pages**:

1. **Integración Continua (`ci-test`)**: valida la sintaxis de todos los módulos con `python -m compileall -q app tests` y ejecuta 5 pruebas unitarias con `python -m unittest`.
2. **Compilación y Artefacto (`build-artifact`)**: ejecuta `python -m app.build` para compilar la aplicación web en `dist/` con el número de build y commit SHA, y empaqueta el artefacto mediante `actions/upload-pages-artifact@v5`.
3. **Despliegue Continuo (`deploy-pages`)**: publica automáticamente el artefacto en GitHub Pages usando `actions/deploy-pages@v5` al entrar código verificado a `main`.

## Comandos locales
```bash
python -m compileall -q app tests
python -m unittest discover -s tests -v
python -m app.build
```

## Versiones utilizadas
- **Python:** 3.12 (CPython, librería estándar)
- **Runner:** `ubuntu-latest` (Ubuntu 24.04 LTS)
- **GitHub Actions:** `actions/checkout@v7`, `actions/setup-python@v7`, `actions/upload-pages-artifact@v5`, `actions/deploy-pages@v5`
