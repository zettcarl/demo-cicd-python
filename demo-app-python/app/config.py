"""
Configuración visible de la aplicación TaskFlow UCAB (Python).
Durante la demostración en vivo, modifica APP_VERSION o RELEASE_BANNER
y haz `git push` para observar el pipeline de GitHub Actions en acción.
"""

APP_NAME = "TaskFlow UCAB"
COURSE_NAME = "Fundamentos de Desarrollo de Software"
APP_VERSION = "1.0.1"
RELEASE_BANNER = "Versión inicial compilada con Python y desplegada con GitHub Actions10"

INITIAL_TASKS = [
    {
        "id": "t1",
        "title": "Definir archivo .github/workflows/ci-cd.yml",
        "category": "Workflow",
        "completed": True,
    },
    {
        "id": "t2",
        "title": "Validar sintaxis (compileall) y pruebas unitarias (unittest)",
        "category": "CI",
        "completed": True,
    },
    {
        "id": "t3",
        "title": "Compilar con Python y empaquetar el artefacto dist/",
        "category": "Artefacto",
        "completed": True,
    },
    {
        "id": "t4",
        "title": "Publicar nueva versión en vivo en GitHub Pages (CD)",
        "category": "CD",
        "completed": False,
    },
]

# git add .
# git commit -m "Actualizar a 1.1.0"
# git push
